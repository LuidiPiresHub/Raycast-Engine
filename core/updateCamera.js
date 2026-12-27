import { player } from '../config/player.js'
import { lerp } from '../utils/lerp.js'

const smooth = 8

export const updateCamera = (deltaTime) => {
  const { state, camera } = player
  const { fov, eyeHeight } = camera

  let targetFov = fov.walk
  let targetEyeHeight = eyeHeight.stand

  if (state.crouching) {
    targetEyeHeight = eyeHeight.crouch
    targetFov = fov.crouch
  }

  if (state.running && state.moving) {
    targetFov = fov.run
  }

  fov.current = lerp(fov.current, targetFov, smooth * deltaTime)

  if (!state.jumping) {
    eyeHeight.current = lerp(eyeHeight.current, targetEyeHeight, smooth * deltaTime)
  }
}