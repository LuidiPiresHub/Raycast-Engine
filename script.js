import { movePlayer } from './core/movePlayer.js'
import { updateCamera } from './core/updateCamera.js'
import { updateKeysState } from './core/keyboard.js'
import { moveCamera } from './core/moveCamera.js'
import { draw3DMap } from './renderer/draw3DMap.js'
import { drawMinimap, drawPlayer } from './renderer/drawMinimap.js'
import { loadTexture } from './core/loadTexture.js'
import { measure } from './renderer/perfOverlay.js'
import { drawStamina } from './renderer/drawStamina.js'
import { clamp } from './utils/clamp.js'
import { world } from './config/world.js'

const mainTag = document.querySelector('.main')
const menu = document.querySelector('.menu')

const textures = {
  wall: null,
  floor: null,
  ceiling: null,
}

let animationId = 0
let lastTime = 0

const loop = (currentTime) => {
  const deltaTime = clamp((currentTime - lastTime) / 1000, 0, 0.1)

  lastTime = currentTime

  movePlayer(deltaTime)
  drawStamina()
  updateCamera(deltaTime)

  drawPlayer()
  measure(() => draw3DMap(textures))

  animationId = requestAnimationFrame(loop)
}

const startGame = () => {
  if (animationId) return

  lastTime = performance.now()
  animationId = requestAnimationFrame(loop)
}

const pauseGame = () => {
  cancelAnimationFrame(animationId)
  animationId = 0
}

const handleMouseMove = (event) => {
  if (document.pointerLockElement !== mainTag) return
  moveCamera(event, mainTag)
}

const handleKeyDown = (event) => {
  if (event.code !== 'Escape' || !document.fullscreenElement) return

  document.exitPointerLock()
  document.exitFullscreen()
}

const handleFullscreenChange = () => {
  const isFullscreen = document.fullscreenElement === mainTag
  menu.classList.toggle('hidden', isFullscreen)

  if (isFullscreen) {
    navigator.keyboard?.lock?.(['Escape'])
    startGame()
  } else {
    navigator.keyboard?.unlock?.()
    pauseGame()
  }
}

const lockPointer = async () => {
  try {
    await mainTag.requestPointerLock()
  } catch (error) {
    console.warn('pointer lock recusado:', error.name)
  }
}

const enterFullscreen = () => {
  lockPointer()

  if (!document.fullscreenElement) {
    mainTag.requestFullscreen()
  }
}

const registerEvents = () => {
  document.addEventListener('keydown', (event) => { updateKeysState(event); handleKeyDown(event) })
  document.addEventListener('keyup', updateKeysState)
  document.addEventListener('mousemove', handleMouseMove)
  document.addEventListener('fullscreenchange', handleFullscreenChange)

  mainTag.addEventListener('click', enterFullscreen)
}

const main = async () => {
  textures.wall = await loadTexture({ url: './assets/BackroomsWall.png', max: 512, repeats: world.wallHeight })
  textures.floor = await loadTexture({ url: './assets/BackroomsFloor.png', max: 512 })
  textures.ceiling = await loadTexture({ url: './assets/BackroomsCeiling.png', max: 512 })

  drawMinimap()
  drawPlayer()
  draw3DMap(textures)

  registerEvents()
}

main()