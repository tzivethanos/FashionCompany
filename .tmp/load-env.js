require('C:/Users/tzive/Desktop/FASHION/node_modules/dotenv').config({ path: 'C:/Users/tzive/Desktop/FASHION/.env.local' })
console.log('ADMIN_USERNAME:', JSON.stringify(process.env.ADMIN_USERNAME))
console.log('ADMIN_PASSWORD_HASH:', JSON.stringify(process.env.ADMIN_PASSWORD_HASH))
