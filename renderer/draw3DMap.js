import { player } from '../config/player.js'
import { world } from '../config/world.js'
import { getCameraView } from '../core/getCameraView.js'
import { drawPlanes } from './drawPlanes.js'
import { drawWalls } from './drawWalls.js'

const map3D = document.querySelector('.map3D')
const map3DCtx = map3D.getContext('2d')

const { canvas_width, canvas_height } = world

const imageData = map3DCtx.createImageData(canvas_width, canvas_height)
const framebuffer = new Uint32Array(imageData.data.buffer)

map3D.width = canvas_width
map3D.height = canvas_height

export const draw3DMap = (textures) => {
  const horizon = canvas_height / 2 + player.camera.pitch * canvas_height
  const cameraView = getCameraView()

  const renderData = { ctx: map3DCtx, horizon, cameraView, framebuffer }

  drawPlanes(renderData, textures)
  map3DCtx.putImageData(imageData, 0, 0)
  
  drawWalls(renderData, textures)
}