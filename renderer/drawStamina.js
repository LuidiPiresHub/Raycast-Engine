import { player } from '../config/player.js'

const staminaBar = document.querySelector('.staminaBar')
const rootStyle = getComputedStyle(document.documentElement)
const FADE_IN_MS = parseFloat(rootStyle.getPropertyValue('--stamina-fade-in'))

let shownAt = 0

export const drawStamina = () => {
  const { current } = player.stamina
  document.documentElement.style.setProperty('--stamina', `${current}%`)

  if (current < 100) {
    if (staminaBar.classList.contains('full')) shownAt = performance.now()
    staminaBar.classList.remove('full')
  } else if (performance.now() - shownAt >= FADE_IN_MS) {
    staminaBar.classList.add('full')
  }
}