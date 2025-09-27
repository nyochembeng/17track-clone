import admin from 'firebase-admin'

let app: admin.app.App | undefined

export function getAdminApp() {
  if (app) return app

  const key = process.env.FIREBASE_SERVICE_ACCOUNT_KEY || ''

  let credential
  try {
    const parsed = key && key.length ? JSON.parse(key) : undefined
    credential = parsed
  } catch (e) {
    credential = undefined
  }

  if (credential) {
    app = admin.initializeApp({
      credential: admin.credential.cert(credential as admin.ServiceAccount),
    })
  } else if (!admin.apps.length) {
    // Try default credentials (will fail if not available)
    app = admin.initializeApp()
  } else {
    app = admin.app()
  }

  return app!
}

export const authAdmin = () => getAdminApp().auth()
