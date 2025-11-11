import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { Resend } from 'resend'
import { OAuth2Client } from 'google-auth-library'
import db from './db.js'

const app = express()
app.use(helmet({
  contentSecurityPolicy: false,
  hsts: false,
  crossOriginResourcePolicy: false,
}))
app.use(express.json())
app.use(cors({ origin: '*', credentials: false }))

// Simple request logger for debugging
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`)
  next()
})

// POST /auth/forgot { email }
app.post('/auth/forgot', (req, res) => {
  const { email } = req.body || {}
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email)
  if (!user || !user.is_verified) return res.status(404).json({ error: 'Account not found' })
  const code = genResetCode()
  const expires = Date.now() + 15 * 60 * 1000
  db.prepare('UPDATE users SET reset_code = ?, reset_expires = ? WHERE id = ?').run(code, expires, user.id)
  const text = `Your Jubazon reset code is ${code}. It expires in 15 minutes.`
  if (!resend) { console.warn('[DEV] reset for', email, '=>', code); return res.json({ ok: true, dev_code: code }) }
  resend.emails.send({ from: resendFrom, to: email, subject: 'Reset your Jubazon password', text })
    .then(() => res.json({ ok: true }))
    .catch((e) => { console.error(e); res.status(500).json({ error: 'Failed to send reset email' }) })
})

// POST /auth/reset { email, code, newPassword }
app.post('/auth/reset', (req, res) => {
  const { email, code, newPassword } = req.body || {}
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email)
  if (!user || !user.reset_code || !user.reset_expires) return res.status(400).json({ error: 'No reset in progress' })
  if (Date.now() > user.reset_expires) return res.status(400).json({ error: 'Reset code expired' })
  if (String(code).toUpperCase() !== String(user.reset_code)) return res.status(400).json({ error: 'Invalid reset code' })
  const hash = bcrypt.hashSync(newPassword || '', 10)
  db.prepare('UPDATE users SET password_hash = ?, reset_code = NULL, reset_expires = NULL WHERE id = ?').run(hash, user.id)
  return res.json({ ok: true })
})

const resendApiKey = process.env.RESEND_API_KEY || ''
const resendFrom = process.env.RESEND_FROM || 'no-reply@example.com'
const jwtSecret = process.env.JWT_SECRET || 'dev-secret'
const resend = resendApiKey ? new Resend(resendApiKey) : null

const googleClientId = process.env.GOOGLE_CLIENT_ID || ''
const googleClient = googleClientId ? new OAuth2Client(googleClientId) : null

function genOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

function genResetCode() {
  return Math.random().toString(36).slice(2, 8).toUpperCase()
}

function issueToken(user) {
  return jwt.sign({ id: user.id, email: user.email, name: user.name }, jwtSecret, { expiresIn: '7d' })
}

// POST /auth/signup { email, password, name }
app.post('/auth/signup', (req, res) => {
  const { email, password, name } = req.body || {}
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Invalid email' })
  const passwordHash = password ? bcrypt.hashSync(password, 10) : null

  const existing = db.prepare('SELECT id,is_verified FROM users WHERE email = ?').get(email)
  if (existing && existing.is_verified) return res.status(409).json({ error: 'Email already registered' })

  const otp = genOtp()
  const otpExpires = Date.now() + 10 * 60 * 1000

  if (existing) {
    db.prepare('UPDATE users SET name = COALESCE(?, name), password_hash = ?, otp = ?, otp_expires = ?, is_verified = 0 WHERE email = ?')
      .run(name || null, passwordHash, otp, otpExpires, email)
  } else {
    db.prepare('INSERT INTO users (email, name, password_hash, is_verified, otp, otp_expires) VALUES (?,?,?,?,?,?)')
      .run(email, name || null, passwordHash, 0, otp, otpExpires)
  }

  const expose = String(process.env.EXPOSE_OTP || '').toLowerCase() === 'true'
  if (!resend) {
    console.warn('[DEV] RESEND_API_KEY missing. OTP for', email, '=>', otp)
    return res.json({ ok: true, dev_otp: otp })
  }
  // Respond immediately; optionally include OTP for testing, then send email asynchronously
  res.json(expose ? { ok: true, dev_otp: otp } : { ok: true })
  resend.emails
    .send({
      from: resendFrom,
      to: email,
      subject: 'Your Jubazon OTP',
      text: `Your verification code is ${otp}. It expires in 10 minutes.`,
    })
    .then(() => console.log('OTP email sent to', email))
    .catch((e) => console.error('Failed to send OTP email', e))
})

// POST /auth/verify { email, otp }
app.post('/auth/verify', (req, res) => {
  const { email, otp } = req.body || {}
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email)
  if (!user || !user.otp || !user.otp_expires) return res.status(400).json({ error: 'No pending verification' })
  if (Date.now() > user.otp_expires) return res.status(400).json({ error: 'OTP expired' })
  if (String(otp) !== String(user.otp)) return res.status(400).json({ error: 'Invalid OTP' })

  db.prepare('UPDATE users SET is_verified = 1, otp = NULL, otp_expires = NULL WHERE id = ?').run(user.id)
  const token = issueToken(user)
  res.json({ token })
})

// POST /auth/resend-otp { email }
app.post('/auth/resend-otp', (req, res) => {
  const { email } = req.body || {}
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email)
  if (!user) return res.status(404).json({ error: 'Account not found' })
  const otp = genOtp()
  const otpExpires = Date.now() + 10 * 60 * 1000
  db.prepare('UPDATE users SET otp = ?, otp_expires = ?, is_verified = 0 WHERE id = ?').run(otp, otpExpires, user.id)
  const expose2 = String(process.env.EXPOSE_OTP || '').toLowerCase() === 'true'
  if (!resend) {
    console.warn('[DEV] RESEND_API_KEY missing. OTP for', email, '=>', otp)
    return res.json({ ok: true, dev_otp: otp })
  }
  // Respond immediately; optionally include OTP, then send email asynchronously
  res.json(expose2 ? { ok: true, dev_otp: otp } : { ok: true })
  resend.emails
    .send({ from: resendFrom, to: email, subject: 'Your Jubazon OTP', text: `Your code is ${otp}` })
    .then(() => console.log('Resent OTP to', email))
    .catch((e) => console.error('Failed to resend OTP', e))
})

// POST /auth/signin { email, password }
app.post('/auth/signin', (req, res) => {
  const { email, password } = req.body || {}
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email)
  if (!user || !user.is_verified) return res.status(401).json({ error: 'Account not verified' })
  if (!user.password_hash) return res.status(401).json({ error: 'Use Google sign-in for this account' })
  const ok = bcrypt.compareSync(password || '', user.password_hash)
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' })
  const token = issueToken(user)
  res.json({ token })
})

// POST /auth/google { idToken }
app.post('/auth/google', async (req, res) => {
  try {
    const { idToken } = req.body || {}
    if (!googleClient) return res.status(500).json({ error: 'GOOGLE_CLIENT_ID not configured' })
    const ticket = await googleClient.verifyIdToken({ idToken, audience: googleClientId })
    const payload = ticket.getPayload()
    const email = payload.email
    const name = payload.name
    if (!email) return res.status(400).json({ error: 'Missing email' })

    let user = db.prepare('SELECT * FROM users WHERE email = ?').get(email)
    if (!user) {
      db.prepare('INSERT INTO users (email, name, is_verified) VALUES (?,?,1)').run(email, name || null)
      user = db.prepare('SELECT * FROM users WHERE email = ?').get(email)
    } else if (!user.is_verified) {
      db.prepare('UPDATE users SET is_verified = 1 WHERE id = ?').run(user.id)
    }
    const token = issueToken(user)
    res.json({ token })
  } catch (e) {
    console.error(e)
    res.status(401).json({ error: 'Google sign-in failed' })
  }
})

const port = process.env.PORT || 4000
app.get('/health', (_req, res) => res.json({ ok: true }))
app.listen(port, '0.0.0.0', () => {
  console.log(`Auth server listening on http://0.0.0.0:${port}`)
})
