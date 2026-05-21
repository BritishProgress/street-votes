// Read data/quotes-raw.csv → write data/quotes.json
// Keeps only rows where "CBP site?" === "Y" and Quote is non-empty.
// Drops all internal columns ("Ideas for signing letter", "Endorsements", etc.).

import { readFileSync, writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')

function parseCSV(text) {
  const rows = []
  let row = []
  let cell = ''
  let inQuotes = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (inQuotes) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++ }
      else if (c === '"') { inQuotes = false }
      else { cell += c }
    } else {
      if (c === '"') inQuotes = true
      else if (c === ',') { row.push(cell); cell = '' }
      else if (c === '\r') { /* skip */ }
      else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = '' }
      else { cell += c }
    }
  }
  if (cell.length || row.length) { row.push(cell); rows.push(row) }
  return rows
}

const TAG_MAP = {
  '': 'Other',
  'YA': 'YIMBY',
  'CBP': 'CBP',
  'CBP/YA': 'YIMBY',
  'Labour moderate, CBP/YA': 'Politics',
  'ex Labour Spad': 'Politics',
  'Soft left MP': 'Politics',
  'Labour SpAd': 'Politics',
  'Labour moderate MP': 'Politics',
  'Labour moderate': 'Politics',
  'Labour peer': 'Politics',
  'Labour cllr': 'Politics',
  'Labour AM': 'Politics',
  'Labour YIMBY': 'Politics',
  'Tory politician': 'Politics',
  'Tory': 'Politics',
  'Lib Dem Peer': 'Politics',
  'Irish politician': 'Politics',
  'Academic': 'Academia',
  'Economist': 'Academia',
  'Former Central banker': 'Academia',
  'Architect': 'Architecture',
  'INTBAU': 'Architecture',
  'Industry': 'Industry',
  'Developer': 'Industry',
  'Entrepeneur': 'Business',
  'Journalist': 'Press',
  'Environmental group': 'Environment',
  'Environmental organisation': 'Environment',
  'Centre-right thinktank': 'Think tank',
  'Centre-left thinktank': 'Think tank',
  'Left wing thinktank': 'Think tank',
  'Think tank': 'Think tank',
  'Lawyer': 'Law',
  'Housing expert': 'Housing',
  'Housing campaigner': 'Housing',
  'Housing Campaigner': 'Housing',
  'Housing camoaigner': 'Housing',
  'HA': 'Housing',
  'NIMBY': 'Housing',
  'Localist org': 'Community',
  'Community organisation': 'Community',
  'Student': 'Students',
  'Transport organisation': 'Transport',
}

// Collapse exotic Unicode whitespace into normal spaces.
const EXOTIC_WS = /[   -​  　]/g

function clean(s) {
  return (s || '')
    .replace(EXOTIC_WS, ' ')
    .replace(/\r/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

const raw = readFileSync(resolve(ROOT, 'data/quotes-raw.csv'), 'utf8')
const rows = parseCSV(raw)
const header = rows.shift()
const idx = Object.fromEntries(header.map((h, i) => [h.trim(), i]))

const required = ['CBP site?', 'Tag', 'Name', 'Role', 'Organisation', 'Quote']
for (const r of required) {
  if (!(r in idx)) throw new Error(`CSV missing column: ${r}`)
}

const out = []
for (const row of rows) {
  if (!row || row.length === 0) continue
  const include = (row[idx['CBP site?']] || '').trim().toUpperCase() === 'Y'
  if (!include) continue
  const quote = clean(row[idx['Quote']])
  if (!quote) continue
  const name = clean(row[idx['Name']])
  if (!name) continue
  const rawTag = clean(row[idx['Tag']])
  const category = TAG_MAP[rawTag] ?? 'Other'
  out.push({
    name,
    role: clean(row[idx['Role']]),
    org: clean(row[idx['Organisation']]),
    quote,
    category,
  })
}

out.sort((a, b) => {
  const ca = a.category.localeCompare(b.category)
  if (ca !== 0) return ca
  return b.quote.length - a.quote.length
})

writeFileSync(
  resolve(ROOT, 'data/quotes.json'),
  JSON.stringify(out, null, 2) + '\n',
  'utf8'
)

console.log(`sanitise-quotes: wrote ${out.length} quotes`)
