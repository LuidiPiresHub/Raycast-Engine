import { player } from '../config/player.js'
import { world } from '../config/world.js'

const { canvas_width, canvas_height } = world

export const drawPlanes = (renderData, textures) => {
  const { horizon, cameraView, framebuffer } = renderData
  const { dirX, dirY, planeX, planeY, projectionDistance } = cameraView

  const rayDirX0 = dirX - planeX
  const rayDirY0 = dirY - planeY

  const rayDirX1 = dirX + planeX
  const rayDirY1 = dirY + planeY

  const stepFactorX = (rayDirX1 - rayDirX0) / canvas_width
  const stepFactorY = (rayDirY1 - rayDirY0) / canvas_width

  for (let y = 0; y < canvas_height; y++) {
    const isFloor = y > horizon
    const rowDistance = isFloor ? y - horizon : horizon - y

    if (rowDistance === 0) continue

    const cameraHeight = isFloor ? player.camera.eyeHeight.current : world.ceilingHeight - player.camera.eyeHeight.current
    const distance = cameraHeight * projectionDistance / rowDistance

    const { pixelbuffer, textureWidth, textureHeight } = isFloor ? textures.floor : textures.ceiling

    const maskX = textureWidth - 1
    const maskY = textureHeight - 1

    const stepU = stepFactorX * distance * textureWidth
    const stepV = stepFactorY * distance * textureHeight

    let u = (player.x + rayDirX0 * distance) * textureWidth
    let v = (player.y + rayDirY0 * distance) * textureHeight

    let index = y * canvas_width

    for (let x = 0; x < canvas_width; x++) {
      framebuffer[index++] = pixelbuffer[(v & maskY) * textureWidth + (u & maskX)]

      u += stepU
      v += stepV
    }
  }
}