// Fails when a tracked file holds a path of somebody's computer (a drive with a folder, or a user folder): this repository is public.
// The site is not published while it fails (.github/workflows/deploy.yml).
//
//   npm run check-paths
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'

const PATTERNS = [
  /(?<![A-Za-z0-9])[A-Za-z]:(?:\\{1,4}|\/(?!\/))[A-Za-z0-9_.$%~-]/, // a drive: c, colon, slash or backslashes (a web address has two slashes after the colon)
  /(?:[\\/])(?:Users|home)[\\/]+[A-Za-z0-9_.-]+[\\/]/, // a user folder, of Windows, macOS or Linux
]

const files = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8', maxBuffer: 1 << 26 }).split('\0').filter(Boolean)
const found = []
for (const file of files) {
  if (!fs.existsSync(file)) continue
  const bytes = fs.readFileSync(file)
  if (bytes.includes(0)) continue // a picture or another binary file
  bytes.toString('utf8').split('\n').forEach((line, i) => {
    if (PATTERNS.some(p => p.test(line))) found.push(`${file}:${i + 1}`)
  })
}

// (the places, not the text: the log of the workflow is public too)
if (found.length) {
  console.error(`${found.length} line(s) hold a path of a computer. Write it relative to the repository or the addon:`)
  for (const f of found.slice(0, 40)) console.error('  ' + f)
  if (found.length > 40) console.error(`  ... and ${found.length - 40} more`)
  process.exit(1)
}
console.log(`No paths of a computer in ${files.length} tracked files.`)
