const b = require('bcryptjs')
const hash = '$2a$12$Td8u22uZ4TrEJLZ.GfT1lOAlrcPGKLoai184UyJTF/95DjZ3/7ecK'
b.compare('Fashion2026', hash).then(r => {
  console.log('match:', r)
  if (!r) {
    b.hash('Fashion2026', 12).then(h => console.log('correct hash:', h))
  }
})
