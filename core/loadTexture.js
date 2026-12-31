export const loadTexture = async ({ url, max, repeats = 1 }) => {
  const texCanvas = document.createElement('canvas')
  const texCtx = texCanvas.getContext('2d', { willReadFrequently: true })

  const img = new Image()
  img.src = url
  await img.decode()

  const mipmaps = []

  while (max >= 1) {
    const scale = max / Math.max(img.naturalWidth, img.naturalHeight)

    const w = Math.round(scale * img.naturalWidth)
    const h = Math.round(scale * img.naturalHeight)

    texCanvas.width = w
    texCanvas.height = h * repeats

    texCtx.imageSmoothingQuality = 'high'

    for (let i = 0; i < repeats; i++) {
      texCtx.drawImage(img, 0, i * h, w, h)
    }

    const imageData = texCtx.getImageData(0, 0, texCanvas.width, texCanvas.height)
    const texBuffer = new Uint32Array(imageData.data.buffer)

    mipmaps.push({ texW: texCanvas.width, texH: texCanvas.height, texBuffer })

    max >>>= 1
  }

  return mipmaps
}