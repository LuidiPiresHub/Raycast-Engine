import { player } from '../config/player.js'
import { world } from '../config/world.js'
import { getMipLevel } from '../utils/getMipLevel.js'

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

  const pixelSize = Math.hypot(stepFactorX, stepFactorY)

  for (let y = 0; y < canvas_height; y++) {
    const isFloor = y > horizon
    const rowDistance = isFloor ? y - horizon : horizon - y

    if (rowDistance === 0) continue

    const cameraHeight = isFloor ? player.camera.eyeHeight.current : world.ceilingHeight - player.camera.eyeHeight.current
    const distance = cameraHeight * projectionDistance / rowDistance

    const mips = isFloor ? textures.floor : textures.ceiling
    const level = getMipLevel(pixelSize * distance * mips[0].texW, mips.length)
    const { texBuffer, texW, texH } = mips[level]

    const maskX = texW - 1
    const maskY = texH - 1

    const stepU = stepFactorX * distance * texW
    const stepV = stepFactorY * distance * texH

    let u = (player.x + rayDirX0 * distance) * texW
    let v = (player.y + rayDirY0 * distance) * texH

    let index = y * canvas_width

    for (let x = 0; x < canvas_width; x++) {
      framebuffer[index++] = texBuffer[(v & maskY) * texW + (u & maskX)]

      u += stepU
      v += stepV
    }
  }
}