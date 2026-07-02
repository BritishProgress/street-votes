import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const ROOT = resolve(import.meta.dirname)

const escapeHtml = (s) =>
  String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

function loadQuotes() {
  try {
    return JSON.parse(readFileSync(resolve(ROOT, 'data/quotes.json'), 'utf8'))
  } catch (err) {
    console.warn('[quotes-injector] data/quotes.json not found — run `node scripts/sanitise-quotes.mjs`')
    return []
  }
}

// Optional avatar override per quote name. Drop a square image in
// public/avatars/ and map the exact `name` to it here. Path is relative
// (matches base: './'). Missing entries → initials monogram; a broken image
// also falls back to initials via the onerror handler in renderQuoteCard.
const AVATARS = {
  'Yuan Yang MP': './avatars/yuan-yang.jpg',
  'Mirte Boot': './avatars/mirte-boot.jpg',
  'JP Spencer': './avatars/jp-spencer.jpg',
  'Rt Revd Dr Guli Francis-Dehqani': './avatars/guli-francis-dehqani.jpg',
  'Tom Rutland MP': './avatars/tom-rutland.jpg',
  'Toby Lloyd': './avatars/toby-lloyd.jpg',
}

function initialsFor(name) {
  return name
    .replace(/\b(MP|Sir|Dr|Prof\.?|Mr|Ms|Mrs|Lord|The|Rt|Revd|Rev)\b\.?/gi, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()
}

function renderQuoteCard(q, { featured = false } = {}) {
  const attribParts = []
  if (q.role) attribParts.push(escapeHtml(q.role))
  if (q.org) attribParts.push(escapeHtml(q.org))
  const attribLine = attribParts.join(' · ')
  const cls = featured ? 'voice-card voice-card--featured' : 'voice-card'
  const bodyHtml = escapeHtml(q.quote)
    .split(/\n+/)
    .map((p) => `<p>${p}</p>`)
    .join('')

  // Featured cards get an "attribution-on-top" head with image-or-initials avatar.
  // The wall stays text-only.
  let headHtml = ''
  if (featured) {
    const avatarSrc = AVATARS[q.name]
    const initials = initialsFor(q.name)
    const inner = avatarSrc
      ? `<img src="${avatarSrc}" alt="" loading="lazy" width="76" height="76" onerror="this.parentElement.dataset.fallback='1';this.replaceWith(Object.assign(document.createElement('span'),{className:'voice-avatar-initials',textContent:'${initials}'}))" />`
      : `<span class="voice-avatar-initials">${escapeHtml(initials)}</span>`
    headHtml = `
      <header class="voice-card-head">
        <div class="voice-avatar"${avatarSrc ? '' : ' data-fallback="1"'}>${inner}</div>
        <div class="voice-attrib voice-attrib--head">
          <span class="name">${escapeHtml(q.name)}</span>
          ${attribLine ? `<span class="role">${attribLine}</span>` : ''}
        </div>
      </header>
    `.trim()
  }

  // Non-featured cards keep attribution at the bottom.
  const footHtml = featured
    ? ''
    : `
      <figcaption class="voice-attrib">
        <span class="name">${escapeHtml(q.name)}</span>
        ${attribLine ? `<span class="role">${attribLine}</span>` : ''}
      </figcaption>
    `.trim()

  return `
    <figure class="${cls}">
      ${headHtml}
      <blockquote>${bodyHtml}</blockquote>
      ${footHtml}
    </figure>
  `.trim()
}

// Pick which quotes get hero billing — by exact `name` match.
// Renders in this order into the 3-wide featured grid, left-to-right,
// top-to-bottom (so first three = top row, next three = second row).
// Cross-spectrum billing: Labour MPs, faith, think tanks, sector authority.
const FEATURED_NAMES = [
  'Yuan Yang MP',
  'Mirte Boot',
  'JP Spencer',
  'Rt Revd Dr Guli Francis-Dehqani',
  'Tom Rutland MP',
  'Toby Lloyd',
]

// These three headline endorsers lead the wall (its first row), in this order.
// They also appear in the featured band above — intended.
const WALL_LEAD = [
  'Mirte Boot',
  'Yuan Yang MP',
  'Toby Lloyd',
]

// Endorsements wall order — mirrors the YIMBY Alliance street-votes page
// (https://yimbyalliance.org/street-votes/), captured as a fixed snapshot.
// Wall cards render in this exact sequence; any quote whose name is not
// listed (e.g. a newly added one) is appended at the end so it never drops.
const WALL_ORDER = [
  'Tom Rutland MP',
  'Alistair Strathern MP',
  'Green Alliance',
  'Rt Revd Dr Guli Francis-Dehqani',
  'Ben Judah',
  'Chris Curtis',
  'Josh Simons',
  'Issy Waite',
  'JP Spencer',
  'Rabbi Motty Pinter',
  'Jamie Ratcliff',
  'Jay Morton',
  'George Eaton',
  'Stella Tsantekidou',
  'Matt Clifford',
  'Tobias Phibbs',
  'Roger Geffen',
  'Max Mosley',
  'Tito Molokwu',
  'David Lawrence',
  'Dan Wilson Craw',
  'Joe Dharampal-Hornby',
  'Kane Emerson',
  'Stian Westlake',
  'Russell Curtis',
  'Marc Harris',
  'Val Bossman-Quarshie',
  'Reuben Young',
  'Jonathan Haskel',
  'Geeta Nanda',
  'Nick Hutchings',
  'Christopher Boyle KC',
  'Sarah Anderson',
  'David McWilliams',
  'Sam Dumitriu',
  'Paul Brocklehurst',
  'Jon Tabbush',
  'Neil Cameron KC',
  'Francis Terry',
  'Fields in Trust',
  'Ben Derbyshire',
  'Sally Copley',
  'Amelia Stewart',
  'Shreya Nanda',
  'Andrew Bennett',
  'Clare Foges',
  'Chris Todd',
  'Rico Wojtulewicz',
  'Tony Travers',
  'Peter Murray',
  'Nicholas Boys Smith',
  'David Milner',
  'Philip Salter',
  'Sir Simon Jenkins',
  'Shaun Spiers',
  'Nicky Gavron',
  'Ben Glover',
  'John Fingleton',
  'Andy Street',
  'Stephen Bush',
  'Royal Town Planning Institute',
  'Dr Edward Shepherd',
  'Mark Pennington',
  'Matthew Lloyd',
  'Peter Franklin',
  'Liam Halligan',
  'Tom Wilson',
  'Guilherme Rodrigues & Anthony Breach',
  'Ike Ijeh',
  'Bright Blue',
  'The Lord Haskel',
  'Tom Chance',
  'Karl Sharro',
  'Fr Andrew Pinsent',
  'Trina Lynksey',
  'Philip Barnes',
  'Dr Billy Christmas',
  'Ryan Shorthouse',
  'Yolande Barnes',
  'Prof. Robert Adam',
  'Tyler Cowen',
  'Rachel Wolf',
  'Rosie Pearson',
  'Richard Blyth',
  'Dr Riëtte Oosthuizen',
  'Lord Taylor of Goss Moor',
  'John Myers',
  'Anya Martin',
  'Rose Grayston',
  'Harriet Wennberg',
  'Philip Box',
  'Paul Thornton',
  'Brian Berry',
  'Matt Bowker',
  'Christopher Katkowski KC',
  'Andrew Montague',
]

function injectQuotes(html) {
  const quotes = loadQuotes()

  const find = (n) => quotes.find((q) => q.name === n)

  const featured = FEATURED_NAMES.map(find).filter(Boolean)

  // The wall is a row-based grid, so this list IS the reading order
  // (left-to-right, top-to-bottom). The three headliners lead, then the rest
  // in WALL_ORDER. Duplicates are skipped; anything not listed is appended so
  // a newly added quote never silently drops.
  const wall = []
  const seen = new Set()
  for (const n of [...WALL_LEAD, ...WALL_ORDER]) {
    const q = find(n)
    if (q && !seen.has(n)) { wall.push(q); seen.add(n) }
  }
  for (const q of quotes) if (!seen.has(q.name)) { wall.push(q); seen.add(q.name) }

  const featuredHtml = featured.map((q) => renderQuoteCard(q, { featured: true })).join('\n')
  const wallHtml = wall.map((q) => renderQuoteCard(q)).join('\n')

  return html
    .replaceAll('<!--QUOTES_FEATURED-->', featuredHtml)
    .replaceAll('<!--QUOTES_WALL-->', wallHtml)
    .replaceAll('<!--QUOTES_TOTAL-->', String(quotes.length))
}

const quotesPlugin = () => ({
  name: 'cbp-svs:inject-quotes',
  transformIndexHtml: {
    order: 'pre',
    handler(html) {
      return injectQuotes(html)
    },
  },
})

export default defineConfig({
  plugins: [quotesPlugin()],
  base: './',
  build: {
    target: 'es2020',
  },
})
