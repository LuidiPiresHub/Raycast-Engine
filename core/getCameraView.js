import { player } from '../config/player.js'
import { world } from '../config/world.js'

export const getCameraView = () => {
  const halfPlaneLength = Math.tan(player.camera.fov.current / 2)
  const projectionDistance = world.canvas_width / 2 / halfPlaneLength

  const dirX = Math.cos(player.angle)
  const dirY = Math.sin(player.angle)

  const planeX = -dirY * halfPlaneLength
  const planeY = dirX * halfPlaneLength

  return { dirX, dirY, planeX, planeY, halfPlaneLength, projectionDistance }
}