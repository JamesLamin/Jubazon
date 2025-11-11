import React, { useEffect, useRef } from 'react'
import { AuthAPI } from '@/lib/api'
import { useNavigate } from 'react-router-dom'
import { Capacitor } from '@capacitor/core'

// Minimal ambient typing for Google Identity Services
declare global { interface Window { google?: any } }

let nativeAuth: any
try {
  // Optional import to avoid bundling errors on web
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  nativeAuth = require('@codetrix-studio/capacitor-google-auth')
} catch {}

const GoogleSignIn: React.FC = () => {
  const divRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID

    if (Capacitor.isNativePlatform() && nativeAuth?.GoogleAuth) {
      // Native flow
      nativeAuth.GoogleAuth.initialize({
        // clientId is read from capacitor.config via serverClientId, but keep if present
        clientId,
        scopes: ['profile', 'email'],
        grantOfflineAccess: true,
      })
      return
    }

    // Web fallback (GIS)
    if (!clientId) return
    const ensureScript = () => new Promise<void>((resolve) => {
      if (window.google?.accounts?.id) return resolve()
      const s = document.createElement('script')
      s.src = 'https://accounts.google.com/gsi/client'
      s.async = true
      s.onload = () => resolve()
      document.head.appendChild(s)
    })

    ensureScript().then(() => {
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: async (resp: any) => {
          try {
            const { token } = await AuthAPI.google(resp.credential)
            localStorage.setItem('token', token)
            navigate('/')
          } catch (e: any) {
            alert(e.message || 'Google sign-in failed')
          }
        },
      })
      if (divRef.current) {
        window.google.accounts.id.renderButton(divRef.current, { theme: 'filled_black', size: 'large', shape: 'pill', text: 'continue_with' })
      }
    })
  }, [])

  const onNativePress = async () => {
    try {
      if (!(Capacitor.isNativePlatform() && nativeAuth?.GoogleAuth)) return
      const r = await nativeAuth.GoogleAuth.signIn()
      const idToken = r.authentication?.idToken || r.idToken
      if (!idToken) throw new Error('No idToken')
      const { token } = await AuthAPI.google(idToken)
      localStorage.setItem('token', token)
      navigate('/')
    } catch (e: any) {
      alert(e.message || 'Google sign-in failed')
    }
  }

  if (Capacitor.isNativePlatform()) {
    return (
      <button onClick={onNativePress} className="w-full h-10 rounded-md bg-black text-white text-sm font-medium">
        Continue with Google
      </button>
    )
  }

  return <div ref={divRef} />
}

export default GoogleSignIn
