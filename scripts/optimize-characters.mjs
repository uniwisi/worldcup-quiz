import sharp from 'sharp'
import { existsSync, readdirSync, unlinkSync, statSync } from 'fs'
import { join } from 'path'

const dir = 'public/characters'
const ids = [
  'samba', 'tank', 'swordsman', 'matador', 'rooster',
  'samurai', 'lion', 'african', 'latin', 'nordic',
]

let totalBefore = 0
let totalAfter = 0

for (const id of ids) {
  const input = join(dir, `${id}.png`)
  const output = join(dir, `${id}.webp`)
  if (!existsSync(input)) {
    if (existsSync(output)) {
      console.log(`skip ${id}.png (webp exists)`)
      totalAfter += statSync(output).size
    }
    continue
  }

  totalBefore += statSync(input).size

  await sharp(input)
    .resize(400, 440, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82, effort: 6 })
    .toFile(output)

  totalAfter += statSync(output).size

  try {
    unlinkSync(input)
  } catch {
    console.warn(`warn: could not delete ${id}.png (file may be open)`)
  }
  console.log(`${id}.png -> ${id}.webp (${(statSync(output).size / 1024).toFixed(1)}KB)`)
}

// 清理副本和残留 PNG
for (const file of readdirSync(dir)) {
  if (file.includes('副本') || (file.endsWith('.png') && ids.some((id) => file.startsWith(id)))) {
    try {
      unlinkSync(join(dir, file))
      console.log(`removed ${file}`)
    } catch {
      console.warn(`warn: could not remove ${file}`)
    }
  }
}

console.log(
  `Done: ${(totalBefore / 1024 / 1024).toFixed(1)}MB -> ${(totalAfter / 1024).toFixed(0)}KB total`
)
