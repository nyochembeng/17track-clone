import { signInWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth'

export function useAuth() {
  const { $firebase } = useNuxtApp()
  const auth = $firebase?.auth

  const user = useState('authUser', () => null as any)

  onAuthStateChanged(auth, async (u) => {
    user.value = u ? { uid: (u as any).uid, email: (u as any).email } : null
  })

  async function signIn(email: string, password: string) {
    if (!auth) throw new Error('Firebase auth not initialized')
    const cred = await signInWithEmailAndPassword(auth, email, password)
    const idToken = await cred.user.getIdToken()
    // send token to server to create a session cookie
    await $fetch('/api/auth/session', { method: 'POST', body: { idToken } })
    return cred.user
  }

  async function signOut() {
    if (!auth) return
    await auth.signOut()
    await $fetch('/api/auth/session', { method: 'POST', body: { idToken: null } }).catch(() => {})
    user.value = null
  }

  return { user, signIn, signOut }
}
