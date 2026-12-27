import { player } from '../config/player.js'
import { world } from '../config/world.js'
import { castRay } from '../core/castRay.js'

const { canvas_width, canvas_height, wallHeight } = world

const rays = canvas_width
const columnWidth = canvas_width / rays

const rayPositions = new Float32Array(rays)
const rayScreenX = new Float32Array(rays)

const preCalc = () => {
  for (let i = 0; i < rays; i++) {
    const planeXPosition = 2 * (i + 0.5) / rays - 1
    rayPositions[i] = planeXPosition
    rayScreenX[i] = i * columnWidth
  }
}

preCalc()

export const drawWalls = (renderData, textures) => {
  const { ctx, horizon, cameraView } = renderData
  const { dirX, dirY, planeX, planeY, projectionDistance } = cameraView

  const { wall } = textures

  const topRelative = wallHeight - player.camera.eyeHeight.current
  const bottomRelative = -player.camera.eyeHeight.current

  for (let i = 0; i < rays; i++) {
    const planeXPosition = rayPositions[i]

    const rayDirX = dirX + planeX * planeXPosition
    const rayDirY = dirY + planeY * planeXPosition

    const { distance, wallX } = castRay(rayDirX, rayDirY)

    const topScreen = horizon - (topRelative / distance) * projectionDistance
    const bottomScreen = horizon - (bottomRelative / distance) * projectionDistance

    const clippedTop = Math.max(0, topScreen)
    const clippedBottom = Math.min(canvas_height, bottomScreen)

    const visibleHeight = clippedBottom - clippedTop
    if (visibleHeight <= 0) continue

    const x = rayScreenX[i]
    const wallScreenHeight = bottomScreen - topScreen
    const textureSourceY = ((clippedTop - topScreen) / wallScreenHeight) * wall.canvasHeight
    const textureSourceHeight = (visibleHeight / wallScreenHeight) * wall.canvasHeight
    const wallTextureX = Math.floor(wallX * wall.textureWidth)

    ctx.drawImage(
      wall.canvas,
      wallTextureX,
      textureSourceY,
      1,
      textureSourceHeight,
      Math.floor(x),
      Math.floor(clippedTop),
      Math.ceil(columnWidth),
      Math.ceil(visibleHeight)
    )
  }
}