import React, { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { AuthAPI } from '@/lib/api'
import { useLocation, useNavigate } from 'react-router-dom'

const Verify: React.FC = () => {
  const loc = useLocation() as any
  const [email, setEmail] = useState<string>(loc?.state?.email || '')
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email) return setError('Missing email')
    if (!/^\d{6}$/.test(otp)) return setError('Enter the 6-digit code')
    try {
      setLoading(true)
      const { token } = await AuthAPI.verify({ email, otp })
      localStorage.setItem('token', token)
      navigate('/')
    } catch (e: any) {
      setError(e.message || 'Verification failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-sm p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Verify email</h1>
      <p className="text-sm text-muted-foreground">We sent a 6-digit code to your email.</p>
      {!!error && <div className="text-sm text-red-600">{error}</div>}
      <form onSubmit={onSubmit} className="space-y-3">
        <Input placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <Input placeholder="OTP" inputMode="numeric" value={otp} onChange={e=>setOtp(e.target.value)} />
        <Button disabled={loading} className="w-full" type="submit">{loading? 'Verifying...' : 'Verify'}</Button>
      </form>
    </div>
  )
}

export default Verify
