import React, { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { AuthAPI } from '@/lib/api'
import { useNavigate, Link } from 'react-router-dom'
import { Eye, EyeOff, Mail, Lock } from 'lucide-react'
import GoogleSignIn from '@/components/GoogleSignIn'

const SignIn: React.FC = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [show, setShow] = useState(false)
  const navigate = useNavigate()

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    try {
      setLoading(true)
      const { token } = await AuthAPI.signin({ email, password })
      localStorage.setItem('token', token)
      navigate('/')
    } catch (e: any) {
      setError(e.message || 'Failed to sign in')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-gradient-to-b from-orange-50 to-white px-4">
      <div className="w-full max-w-sm rounded-3xl bg-white shadow-sm p-6 space-y-5">
        <div className="text-center space-y-1">
          <h1 className="text-xl font-semibold text-neutral-900">Login here</h1>
          <p className="text-sm text-neutral-500">Welcome back you've been missed!</p>
        </div>
        {!!error && <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-md p-2">{error}</div>}
        <form onSubmit={onSubmit} className="space-y-3">
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400"/>
            <Input className="pl-9" placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400"/>
            <Input className="pl-9 pr-10" placeholder="Password" type={show? 'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} />
            <button type="button" onClick={()=>setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500">
              {show? <EyeOff className="h-4 w-4"/> : <Eye className="h-4 w-4"/>}
            </button>
          </div>
          <div className="flex justify-end -mt-1">
            <Link to="/forgot" className="text-xs text-orange-600">Forgot your password?</Link>
          </div>
          <Button disabled={loading} className="w-full bg-orange-500 hover:bg-orange-600" type="submit">{loading? 'Signing in...' : 'Sign in'}</Button>
        </form>
        <div className="text-center text-sm text-neutral-600">Don't have an account?</div>
        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-1"><GoogleSignIn /></div>
          <button disabled className="h-10 rounded-md border text-xs text-neutral-400">Facebook</button>
          <button disabled className="h-10 rounded-md border text-xs text-neutral-400">Apple</button>
        </div>
        <div className="text-sm text-center"><Link className="underline text-orange-600" to="/signup">Create new account</Link></div>
      </div>
    </div>
  )
}

export default SignIn
