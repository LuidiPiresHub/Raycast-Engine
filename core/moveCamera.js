import { player } from '../config/player.js'
import { clamp } from '../utils/clamp.js'

const SENSITIVITY_X = 0.002
const SENSITIVITY_Y = 0.002

export const moveCamera = ({ movementX, movementY }, mainTag) => {
  if (document.pointerLockElement !== mainTag) return

  player.angle += movementX * SENSITIVITY_X

  const nextPitch = player.camera.pitch - movementY * SENSITIVITY_Y

  player.camera.pitch = clamp(nextPitch, -player.camera.pitchLimit, player.camera.pitchLimit)
}