const menuToggle = document.querySelector('.menu-toggle')
const primaryNav = document.querySelector('#primary-nav')

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true'
  menuToggle.setAttribute('aria-expanded', String(!isOpen))
  primaryNav?.classList.toggle('is-open', !isOpen)
})

primaryNav?.addEventListener('click', (event) => {
  if (!(event.target instanceof Element) || !event.target.closest('a')) return

  primaryNav.classList.remove('is-open')
  menuToggle?.setAttribute('aria-expanded', 'false')
})

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || menuToggle?.getAttribute('aria-expanded') !== 'true') return

  primaryNav?.classList.remove('is-open')
  menuToggle.setAttribute('aria-expanded', 'false')
  menuToggle.focus()
})

const stageDescriptions = {
  farmers: 'Smallholder farmers and cooperative groups are at the centre of coordinated agricultural work.',
  support: 'Farmer education, mechanisation, agricultural inputs, and plantation development support production.',
  markets: 'Build relationships that connect producers, partners, and buyers.',
}

const stageDetails = document.querySelector('#stage-details')
const chainStages = document.querySelectorAll('.chain-stage')

chainStages.forEach((stage) => {
  stage.addEventListener('click', () => {
    const selectedStage = stage.dataset.stage
    const description = selectedStage ? stageDescriptions[selectedStage] : undefined

    if (!description || !stageDetails) return

    chainStages.forEach((button) => {
      const isActive = button === stage
      button.classList.toggle('is-active', isActive)
      button.setAttribute('aria-pressed', String(isActive))
    })
    stageDetails.textContent = description
  })
})
