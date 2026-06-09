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

// Optional avatar override per quote name. Drop a square image at the absolute
// public path and it will be picked up. Missing entries → initials monogram.
const AVATARS = {}

function initialsFor(name) {
  return name
    .replace(/\b(MP|Sir|Dr|Prof\.?|Mr|Ms|Mrs|Lord|The)\b\.?/gi, '')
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
      ? `<img src="${avatarSrc}" alt="" loading="lazy" width="56" height="56" onerror="this.parentElement.dataset.fallback='1';this.replaceWith(Object.assign(document.createElement('span'),{className:'voice-avatar-initials',textContent:'${initials}'}))" />`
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
// Cross-spectrum default: Labour MP, climate/economics voice, sector authority.
const FEATURED_NAMES = [
  'Yuan Yang MP',
  'Mirte Boot',
  'Toby Lloyd',
]

function injectQuotes(html) {
  const quotes = loadQuotes()

  const featured = FEATURED_NAMES
    .map((n) => quotes.find((q) => q.name === n))
    .filter(Boolean)
  const featuredSet = new Set(featured)
  const wall = quotes.filter((q) => !featuredSet.has(q))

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
