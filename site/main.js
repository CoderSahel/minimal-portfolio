const words = [...document.querySelectorAll('.word')]
const panels = [...document.querySelectorAll('.panel')]
const filters = [...document.querySelectorAll('.filter button')]
const projects = [...document.querySelectorAll('.projects li')]

function open(kind) {
  words.forEach(w => w.setAttribute('aria-expanded', w.dataset.kind === kind))
  panels.forEach(p => p.classList.toggle('on', p.id === `p-${kind}`))
}

function filter(kind) {
  filters.forEach(f => f.setAttribute('aria-pressed', f.dataset.show === kind))
  projects.forEach(p => { p.hidden = kind !== 'all' && !p.dataset.kind.split(' ').includes(kind) })
}

for (const word of words) {
  const choose = () => { open(word.dataset.kind) }
  word.addEventListener('click', choose)
  word.addEventListener('focus', choose)
  word.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') choose() })
}
for (const control of document.querySelectorAll('[data-show]')) {
  control.addEventListener('click', () => { filter(control.dataset.show) })
}

const copy = document.querySelector('.copy')
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('sahel22.vis@gmail.com')
    copy.textContent = 'Copied'
  } catch {
    copy.textContent = 'Copy failed'
  }
  setTimeout(() => { copy.textContent = 'Copy email' }, 2000)
})
