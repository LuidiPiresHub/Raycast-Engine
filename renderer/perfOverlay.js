const UPDATE_MS = 500
const PAUSE_MS = 500

const overlay = document.createElement('div')

overlay.style.cssText = `
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 10;
  padding: 6px 10px;
  font: 14px monospace;
  white-space: pre;
  color: lime;
  background: rgba(0, 0, 0, 0.6);
  pointer-events: none;
  border-radius: 10px;
`

document.querySelector('.main').appendChild(overlay)

const TOGGLE_KEY = 'KeyK'

overlay.hidden = true

document.addEventListener('keydown', (event) => {
  if (event.code !== TOGGLE_KEY || event.repeat) return

  event.preventDefault()
  overlay.hidden = !overlay.hidden
})

let frames = 0
let totalMs = 0
let minMs = Infinity
let maxMs = 0
let periodStart = 0
let lastCall = -Infinity

const reset = (now) => {
  frames = 0
  totalMs = 0
  minMs = Infinity
  maxMs = 0
  periodStart = now
}

const show = (periodMs) => {
  overlay.textContent = [
    `FPS:    ${(frames * 1000 / periodMs).toFixed(1)}`,
    `Média:  ${(totalMs / frames).toFixed(2)} ms`,
    `Mínimo: ${minMs.toFixed(2)} ms`,
    `Máximo: ${maxMs.toFixed(2)} ms`,
  ].join('\n')
}

export const measure = (fn) => {
  const start = performance.now()

  if (start - lastCall > PAUSE_MS) {
    reset(start)
  } else if (start - periodStart >= UPDATE_MS) {
    show(start - periodStart)
    reset(start)
  }

  lastCall = start

  fn()

  const elapsed = performance.now() - start

  frames++
  totalMs += elapsed
  minMs = Math.min(minMs, elapsed)
  maxMs = Math.max(maxMs, elapsed)
}