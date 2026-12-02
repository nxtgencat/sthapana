/**
 * Enforces the data-layer boundary: only src/data may import the fixtures.
 * Run by `pnpm lint`.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

const root = join(process.cwd(), 'src')
const offenders = []

const FORBIDDEN = [/@\/data\/db\//, /@\/data\/seed/, /\.\.\/data\/db\//, /\.\.\/db\//, /from '\.\/db\//]

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) {
      walk(full)
      continue
    }
    if (!/\.(ts|tsx)$/.test(entry)) continue
    const rel = relative(root, full).split(sep).join('/')
    if (rel.startsWith('data/')) continue
    const source = readFileSync(full, 'utf8')
    for (const pattern of FORBIDDEN) {
      if (pattern.test(source)) {
        offenders.push(`${rel} imports a fixture directly (${pattern})`)
      }
    }
  }
}

walk(root)

if (offenders.length > 0) {
  console.error('Data boundary violations:\n' + offenders.map((o) => `  - ${o}`).join('\n'))
  console.error('\nUI code must go through src/data/repositories via a feature queries.ts file.')
  process.exit(1)
}

console.log('Data boundary clean.')
