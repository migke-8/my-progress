const canvas = document.getElementsByTagName("canvas")[0]
const ctx = canvas.getContext("bitmaprenderer")
const renderer = Renderer()
let x = 0
let y = 0

requestAnimationFrame(loop)

function loop(dt) {
  x -= 1.0
  y -= 2
  renderer.clear()
  renderer.fillRect(0b11100000, x, y, 16, 16)
  renderer.fillRect(0b11100000, x + 64, y, 16, 16)
  renderer.fillRect(0b11100000, x - 64, y - 64, 16, 16)
  renderer.fillRect(0b11100000, x + 64, y + 64, 16, 16)
  ctx.transferFromImageBitmap(renderer.render())
  requestAnimationFrame(loop)
}
function Renderer() {
  const buffer = new Uint8ClampedArray(canvas.width * canvas.height)
  const offCanvas = new OffscreenCanvas(canvas.width, canvas.height)
  const ctx = offCanvas.getContext("2d", { willReadFrequently: true })


  return {
    clear: () => {
      for (let i = 0; i < buffer.length; i++) {
        buffer[i] = 0b11100111
      }
    },
    fillRect: (color, x, y, width, height) => {
      for (let row = 0; row < height; row++) {
        for (let col = 0; col < width; col++) {
          const pixelX = x + col
          const pixelY = y + row
          buffer[getIndex(pixelX, pixelY)] = color
        }
      }
    },
    render: () => {
      const canvasData = ctx.getImageData(0, 0, offCanvas.width, offCanvas.height)
      for (let i = 0; i < buffer.length; i++) {
        const translatedIndex = i * 4
        const byteBy3Bits = 36.4 // 255/0b111
        const byteBy2Bits = 85.0 // 255/0b011

        canvasData.data[translatedIndex + 0] = ((buffer[i] >>> 5) & 0b111) * byteBy3Bits
        canvasData.data[translatedIndex + 1] = ((buffer[i] >>> 3) & 0b011) * byteBy2Bits
        canvasData.data[translatedIndex + 2] = ((buffer[i] >>> 0) & 0b111) * byteBy3Bits
        canvasData.data[translatedIndex + 3] = 255
      }
      ctx.putImageData(canvasData, 0, 0)
      return offCanvas.transferToImageBitmap()
    }
  }
  function getIndex(x, y) {
    return x+y*width
  }
}
