import { player } from '../config/player.js'
import { world } from '../config/world.js'
import { castRay } from '../core/castRay.js'
import { getMipLevel } from '../utils/getMipLevel.js'

const { canvas_width, canvas_height, wallHeight } = world

const rays = canvas_width
const rayPositions = new Float32Array(rays)

for (let i = 0; i < rays; i++) {
  rayPositions[i] = 2 * (i + 0.5) / rays - 1
}

export const drawWalls = (renderData, textures) => {
  const { horizon, cameraView, framebuffer } = renderData
  const { dirX, dirY, planeX, planeY, projectionDistance } = cameraView

  const mips = textures.wall

  const topRelative = wallHeight - player.camera.eyeHeight.current
  const bottomRelative = -player.camera.eyeHeight.current

  for (let i = 0; i < rays; i++) {
    const planeXPosition = rayPositions[i]

    const rayDirX = dirX + planeX * planeXPosition
    const rayDirY = dirY + planeY * planeXPosition

    const { distance, wallX } = castRay(rayDirX, rayDirY)

    const topScreen = horizon - (topRelative / distance) * projectionDistance
    const bottomScreen = horizon - (bottomRelative / distance) * projectionDistance

    const yStart = Math.max(0, Math.ceil(topScreen - 0.5))
    const yEnd = Math.min(canvas_height, Math.ceil(bottomScreen - 0.5))
    if (yStart >= yEnd) continue

    const wallScreenHeight = bottomScreen - topScreen
    const { texBuffer, texW, texH } = mips[getMipLevel(mips[0].texH / wallScreenHeight, mips.length)]

    const texX = Math.min((wallX * texW) | 0, texW - 1)
    const step = texH / wallScreenHeight

    let v = (yStart + 0.5 - topScreen) * step
    let index = yStart * canvas_width + i

    for (let y = yStart; y < yEnd; y++) {
      framebuffer[index] = texBuffer[(v | 0) * texW + texX]

      index += canvas_width
      v += step
    }
  }
}