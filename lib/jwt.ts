import { SignJWT, jwtVerify, type JWTPayload } from 'jose'

function getSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET ?? ''
  if (!secret) throw new Error('JWT_SECRET is not set in environment variables')

  for (let i = 0; i < secret.length; i++) {
    if (secret.charCodeAt(i) > 127) {
      throw new Error(
        `JWT_SECRET contains a non-ASCII character at index ${i} (code: ${secret.charCodeAt(i)}). ` +
        `Regenerate with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
      )
    }
  }

  return new TextEncoder().encode(secret)
}

export async function signToken(payload: Record<string, unknown>): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getSecret())
}

export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret())
    return payload
  } catch {
    return null
  }
}
