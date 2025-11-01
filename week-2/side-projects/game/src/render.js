export function Screen(width, height, element = document.body) {
  const canvas = document.createElement("canvas")
  const ctx = canvas.getContext("bitmaprenderer")

  canvas.width = width
  canvas.height = height
  element.appendChild(canvas)

  return {
    renderer: new Renderer(width, height),
    output: () => ctx.transferFromImageBitmap(this.renderer.render())
  }
}
function Renderer(width, height) {
  const buffer = ScreenBuffer()
  const offCanvas = new OffscreenCanvas(width, height)
  const ctx = offCanvas.getContext("2d", { willReadFrequently: true })


  return {
    clear: (color) => buffer.setAll(color),
    fillRect: (color, x, y, width, height, depth = 0) => {
      for (let row = 0; row < height; row++) {
        for (let col = 0; col < width; col++) {
          const pixelX = x + col
          const pixelY = y + row
          buffer.set2D(pixelX, pixelY, color, depth)
        }
      }
    },
    render: () => {
      const canvasData = ctx.getImageData(0, 0, width, height)
      for (let i = 0; i < buffer.length; i++) {
        const translatedIndex = i * 4
        const byteBy3Bits = 36.4 // 255 / 0b111
        const byteBy2Bits = 85.0 // 255 / 0b011

        canvasData.data[translatedIndex + 0] = ((buffer[i] >>> 5) & 0b111) * byteBy3Bits
        canvasData.data[translatedIndex + 1] = ((buffer[i] >>> 3) & 0b011) * byteBy2Bits
        canvasData.data[translatedIndex + 2] = ((buffer[i] >>> 0) & 0b111) * byteBy3Bits
        canvasData.data[translatedIndex + 3] = 255
      }
      ctx.putImageData(canvasData, 0, 0)
      return offCanvas.transferToImageBitmap()
    }
  }
}

function ScreenBuffer(width, height) {
  const pixelBuffer = new Uint8ClampedArray(width * height)
  const depthBuffer = new Array(width * height)
  return {
    set2D:
      (x, y, color, depth = 0) => this.set(getIndex(x, y), color, depth),
    set:
      (index, color, depth = 0) =>
        depth >= depthBuffer[index] &&
          index > 0 || index < pixelBuffer.length ?
          (
            depthBuffer[index] = depth,
            pixelBuffer[index] = color % 256
          ) :
          -1,
    setAll:
      (color, depth = 0) => (pixelBuffer.fill(color % 256), depthBuffer.fill(depth))
  }
  function getIndex(x, y) {
    return x + y * width
  }
}
