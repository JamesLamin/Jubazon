import React, { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { AuthAPI } from '@/lib/api'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, User, Mail, Lock } from 'lucide-react'

const SignUp: React.FC = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [show1, setShow1] = useState(false)
  const [show2, setShow2] = useState(false)
  const navigate = useNavigate()

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    if (!okEmail) return setError('Enter a valid email')
    if (password !== confirm) return setError('Passwords do not match')
    try {
      setLoading(true)
      const res = await AuthAPI.signup({ email, password: password || undefined, name: name || undefined }) as any
      if (res?.dev_otp) {
        alert(`DEV OTP: ${res.dev_otp}`)
      }
      navigate('/verify', { state: { email, devOtp: res?.dev_otp } })
    } catch (e: any) {
      setError(e.message || 'Failed to sign up')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-gradient-to-b from-orange-50 to-white px-4">
      <div className="w-full max-w-sm rounded-3xl bg-white shadow-sm p-6 space-y-5">
        <div className="text-center space-y-1">
          <h1 className="text-xl font-semibold text-neutral-900">Create Account</h1>
          <p className="text-sm text-neutral-500">Sign up so you can explore all the existing jobs</p>
        </div>
        {!!error && <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-md p-2">{error}</div>}
        <form onSubmit={onSubmit} className="space-y-3">
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400"/>
            <Input className="pl-9" placeholder="Full Name" value={name} onChange={e=>setName(e.target.value)} />
          </div>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400"/>
            <Input className="pl-9" placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400"/>
            <Input className="pl-9 pr-10" placeholder="Password" type={show1? 'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} />
            <button type="button" onClick={()=>setShow1(!show1)} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500">
              {show1? <EyeOff className="h-4 w-4"/> : <Eye className="h-4 w-4"/>}
            </button>
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400"/>
            <Input className="pl-9 pr-10" placeholder="Confirm Password" type={show2? 'text':'password'} value={confirm} onChange={e=>setConfirm(e.target.value)} />
            <button type="button" onClick={()=>setShow2(!show2)} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500">
              {show2? <EyeOff className="h-4 w-4"/> : <Eye className="h-4 w-4"/>}
            </button>
          </div>
          {password && confirm && password !== confirm && (
            <div className="text-xs text-red-600">Passwords do not match.</div>
          )}
          <Button disabled={loading} className="w-full bg-orange-500 hover:bg-orange-600" type="submit">{loading? 'Sending OTP...' : 'Sign up'}</Button>
        </form>
        <div className="text-center text-sm text-neutral-600">Or continue with</div>
        <div className="grid grid-cols-3 gap-3">
          <button disabled className="h-10 rounded-md border text-xs text-neutral-400">Google</button>
          <button disabled className="h-10 rounded-md border text-xs text-neutral-400">Facebook</button>
          <button disabled className="h-10 rounded-md border text-xs text-neutral-400">Apple</button>
        </div>
        <div className="text-sm text-center">
          Already have an account? <a className="underline" href="#/signin">Sign in</a>
        </div>
      </div>
    </div>
  )
}

export default SignUp
