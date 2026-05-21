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
