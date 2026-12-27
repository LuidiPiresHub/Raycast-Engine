import { map } from './map.js'

const mapWidth = 30
const mapHeight = 30

const canvas_width = 1920
const canvas_height = 1080

const wallHeight = 4
const ceilingHeight = 4

export const world = {
  map,
  mapWidth,
  mapHeight,

  canvas_height,
  canvas_width,

  wallHeight,
  ceilingHeight,
}