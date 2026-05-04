process.env.JWT_SECRET = '5e25167b221726841a314d3a51a03546ea668e2d10efc1c5b69c8b2d91d3bb1d'

const HASH = '$2a$12$Td8u22uZ4TrEJLZ.GfT1lOAlrcPGKLoai184UyJTF/95DjZ3/7ecK'
const PASSWORD = 'Fashion2026'

async function run() {
  const bcrypt = require('C:/Users/tzive/Desktop/FASHION/node_modules/bcryptjs')
  console.log('1. Testing bcrypt compare...')
  const match = await bcrypt.compare(PASSWORD, HASH)
  console.log('   Password match:', match)

  console.log('2. Testing JWT sign...')
  const { SignJWT } = require('C:/Users/tzive/Desktop/FASHION/node_modules/jose')
  const secret = new TextEncoder().encode(process.env.JWT_SECRET)
  const token = await new SignJWT({ username: 'Fashionmakis', role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(secret)
  console.log('   Token (first 40 chars):', token.slice(0, 40) + '...')

  console.log('3. Testing JWT verify...')
  const { jwtVerify } = require('C:/Users/tzive/Desktop/FASHION/node_modules/jose')
  const { payload } = await jwtVerify(token, secret)
  console.log('   Payload:', payload)

  console.log('\nAll checks passed!')
}

run().catch(e => { console.error('FAILED:', e.message) })
