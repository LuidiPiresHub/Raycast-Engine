import { player } from '../config/player.js'

export const updateCamera = (deltaTime) => {
  let targetFov = player.camera.fov.walk
  let targetEyeHeight = player.camera.eyeHeight.stand

  if (player.state.crouching) {
    targetEyeHeight = player.camera.eyeHeight.crouch
    targetFov = player.camera.fov.crouch
  }
  
  if (player.state.running && player.state.moving) {
    targetFov = player.camera.fov.run
  }
  
  const smooth = 8
  player.camera.fov.current += (targetFov - player.camera.fov.current) * smooth * deltaTime
  player.camera.eyeHeight.current += (targetEyeHeight - player.camera.eyeHeight.current) * smooth * deltaTime
}