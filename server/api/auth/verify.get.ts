import { defineEventHandler, getCookie } from 'h3'
import { authAdmin } from '../../utils/firebaseAdmin'

export default defineEventHandler(async (event) => {
  const session = getCookie(event, 'session')
  if (!session) return { authenticated: false }

  try {
    const decoded = await authAdmin().verifySessionCookie(session, true)
    return { authenticated: true, uid: decoded.uid, decoded }
  } catch (err) {
    return { authenticated: false }
  }
})
