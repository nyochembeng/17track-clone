import { defineEventHandler, readBody, setCookie } from 'h3'
import { authAdmin } from '../../utils/firebaseAdmin'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const idToken: string = body.idToken
  if (!idToken) return { error: 'No idToken provided' }

  try {
    const cookie = await authAdmin().createSessionCookie(idToken, { expiresIn: 60 * 60 * 24 * 5 * 1000 }) // 5 days
    setCookie(event, 'session', cookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 5,
    })
    return { success: true }
  } catch (err) {
    return { error: String(err) }
  }
})
