import { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.jubazon.app',
  appName: 'Jubazon',
  webDir: 'dist',
  bundledWebRuntime: false,
  plugins: {
    GoogleAuth: {
      scopes: ['profile', 'email'],
      serverClientId: '921229753843-q6mprdr131otqeuadpfjitvepskpk7hs.apps.googleusercontent.com',
      grantOfflineAccess: true,
      forceCodeForRefreshToken: true
    }
  }
}

export default config
