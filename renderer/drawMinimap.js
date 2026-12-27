import { world } from '../config/world.js'
import { player } from '../config/player.js'
import { castRay } from '../core/castRay.js'
import { getCameraView } from '../core/getCameraView.js'

const playerMap = document.querySelector('.playerMap')
const playerMapCtx = playerMap.getContext('2d')

const minimap = document.querySelector('.minimap')
const minimapCtx = minimap.getContext('2d')

const { map, mapWidth, mapHeight } = world

const minimapSize = 500

const cellSizeY = minimapSize / mapWidth
const cellSizeX = minimapSize / mapHeight

minimap.height = minimapSize
minimap.width = minimapSize

playerMap.height = minimapSize
playerMap.width = minimapSize

const colorMap = {
  0: 'rgb(255, 255, 255)',
  1: 'rgb(0, 0, 0)',
}

export const drawMinimap = () => {
  for (let y = 0; y < mapHeight; y++) {
    for (let x = 0; x < mapWidth; x++) {
      const chunk = map[y * mapWidth + x]
      minimapCtx.fillStyle = colorMap[chunk]
      minimapCtx.fillRect(
        Math.floor(x * cellSizeX),
        Math.floor(y * cellSizeY),
        Math.ceil(cellSizeX),
        Math.ceil(cellSizeY)
      )
    }
  }
}

const defaultArrowOptions = {
  color: 'red',
  tip: 2,
  wing: 1,
  back: 1,
  notch: 0.3,
}

const drawArrow = (x, y, angle, size, options = defaultArrowOptions) => {
  const dirX = Math.cos(angle)
  const dirY = Math.sin(angle)

  const perpX = -dirY
  const perpY = dirX

  playerMapCtx.fillStyle = options.color

  playerMapCtx.beginPath()

  playerMapCtx.moveTo(
    x + dirX * size * options.tip,
    y + dirY * size * options.tip,
  )

  playerMapCtx.lineTo(
    x - dirX * size * options.back + perpX * size * options.wing,
    y - dirY * size * options.back + perpY * size * options.wing,
  )

  playerMapCtx.lineTo(
    x - dirX * size * options.notch,
    y - dirY * size * options.notch,
  )

  playerMapCtx.lineTo(
    x - dirX * size * options.back - perpX * size * options.wing,
    y - dirY * size * options.back - perpY * size * options.wing,
  )

  playerMapCtx.closePath()
  playerMapCtx.fill()
}

playerMapCtx.lineWidth = 5
playerMapCtx.strokeStyle = 'lime'

const rays = minimapSize

const drawRays = () => {
  const { dirX, dirY, planeX, planeY } = getCameraView()

  for (let i = 0; i < rays; i++) {
    const planeXPosition = 2 * (i + 0.5) / rays - 1

    const rayDirX = dirX + (planeX * planeXPosition)
    const rayDirY = dirY + (planeY * planeXPosition)

    const { hitX, hitY } = castRay(rayDirX, rayDirY)

    playerMapCtx.beginPath()

    playerMapCtx.moveTo(
      player.x * cellSizeX,
      player.y * cellSizeY,
    )

    playerMapCtx.lineTo(
      hitX * cellSizeX,
      hitY * cellSizeY,
    )

    playerMapCtx.stroke()
  }
}

export const drawPlayer = () => {
  playerMapCtx.clearRect(0, 0, minimapSize, minimapSize)

  drawRays()

  drawArrow(
    player.x * cellSizeX,
    player.y * cellSizeY,
    player.angle,
    Math.min(cellSizeX, cellSizeY) * 0.8,
  )
}