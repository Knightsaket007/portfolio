const root = document.documentElement
const theme = document.querySelector('#theme')
const menu = document.querySelector('#menu')
const nav = document.querySelector('nav')

root.classList.add('js')
theme.setAttribute('aria-pressed', root.classList.contains('light'))
theme.onclick = () => {
  const light = root.classList.toggle('light')
  theme.setAttribute('aria-pressed', light)
  try {
    localStorage.setItem('theme', light ? 'light' : 'dark')
  } catch {}
}

function setOpen(open) {
  menu.setAttribute('aria-expanded', open)
}
menu.onclick = () => setOpen(menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setOpen(false)
})
nav.addEventListener('focusout', event => {
  if (!nav.contains(event.relatedTarget)) setOpen(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setOpen(false)
    menu.focus()
  }
})

if (document.querySelector('.filters')) setupCollections()

// Both collections are visible until the controls are ready.
function setupCollections() {
  const filters = [...document.querySelectorAll('.filters button')]
  const panels = filters.map(button => document.getElementById(button.getAttribute('aria-controls')))

  function selectWork(index) {
    filters.forEach((button, i) => {
      button.setAttribute('aria-pressed', i === index)
      panels[i].hidden = i !== index
    })
  }

  filters.forEach((button, i) => {
    button.addEventListener('click', () => selectWork(i))
  })

  function revealProject() {
    const target = document.getElementById(location.hash.slice(1))
    const index = panels.findIndex(panel => panel.contains(target))
    if (index < 0) return
    selectWork(index)
    target.scrollIntoView()
  }

  selectWork(0)
  document.querySelector('.filters').hidden = false
  revealProject()
  window.addEventListener('hashchange', revealProject)
  // Reveal the target before native anchor navigation, even on a repeated hash.
  document.querySelectorAll('a[href="#clients"]').forEach(link => {
    link.addEventListener('click', () => selectWork(0))
  })
}
