import { clamp } from './clamp.js'

export const getMipLevel = (texelsPerPixel, levels) =>
  clamp(Math.floor(Math.log2(texelsPerPixel)), 0, levels - 1)