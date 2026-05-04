import { cookies } from 'next/headers'
import { signToken, comparePassword } from '@/lib/auth'

const ADMIN_USERNAME = 'fashionmakis'
const ADMIN_PASSWORD_HASH = '$2a$12$Td8u22uZ4TrEJLZ.GfT1lOAlrcPGKLoai184UyJTF/95DjZ3/7ecK'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { username, password } = body as { username: string; password: string }

    if (!username || !password) {
      return Response.json({ error: 'Username and password required' }, { status: 400 })
    }

    if (!process.env.JWT_SECRET) {
      console.error('JWT_SECRET is not set')
      return Response.json({ error: 'Server configuration error' }, { status: 500 })
    }

    const validUsername = username.toLowerCase() === ADMIN_USERNAME
    const validPassword = await comparePassword(password, ADMIN_PASSWORD_HASH)

    if (!validUsername || !validPassword) {
      return Response.json({ error: 'Invalid credentials' }, { status: 401 })
    }

    const token = await signToken({ username, role: 'admin' })

    cookies().set('admin_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    })

    return Response.json({ success: true })
  } catch (err) {
    console.error('Login error:', err)
    return Response.json({ error: 'Login failed — check server logs' }, { status: 500 })
  }
}
