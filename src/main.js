import './styles.css'

// Mobile nav
const body = document.body
const burger = document.querySelector('.burger')
const navList = document.getElementById('primary-nav')

if (burger && navList) {
  const toggle = (open) => {
    const isOpen = open ?? !body.classList.contains('nav-open')
    body.classList.toggle('nav-open', isOpen)
    burger.setAttribute('aria-expanded', String(isOpen))
  }
  burger.addEventListener('click', () => toggle())
  navList.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') toggle(false)
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && body.classList.contains('nav-open')) toggle(false)
  })
}

// Endorsements wall — shortest-column masonry.
// Keeps the card order (priority): card 1→col 1, 2→col 2, 3→col 3 (top row),
// then each subsequent card drops into the currently-shortest column, so
// columns pack tightly with no row gaps while earlier cards stay higher up.
const wall = document.querySelector('.voices-wall')
if (wall) {
  const colsFor = (w) => (w <= 540 ? 1 : w <= 820 ? 2 : w >= 1600 ? 4 : 3)
  const cards = Array.from(wall.querySelectorAll('.voice-card')) // original order, cached
  let currentCols = 0
  const layout = () => {
    const n = colsFor(window.innerWidth)
    if (n === currentCols) return
    currentCols = n
    wall.querySelectorAll('.vw-col').forEach((c) => c.remove())
    wall.classList.add('is-masonry')
    const cols = []
    for (let i = 0; i < n; i++) {
      const col = document.createElement('div')
      col.className = 'vw-col'
      wall.appendChild(col)
      cols.push(col)
    }
    for (const card of cards) {
      let shortest = cols[0]
      for (const c of cols) if (c.offsetHeight < shortest.offsetHeight) shortest = c
      shortest.appendChild(card)
    }
  }
  layout()
  // Re-balance once webfonts settle (card heights change), and on breakpoint change.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { currentCols = 0; layout() })
  }
  let resizeTimer
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(layout, 150)
  })
}

// Newsletter form (stub)
const form = document.getElementById('newsletter-form')
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const input = form.querySelector('input')
    const button = form.querySelector('button')
    input.value = ''
    input.setAttribute('placeholder', 'Thanks — we’ll be in touch.')
    button.textContent = 'Subscribed'
    button.disabled = true
  })
}
