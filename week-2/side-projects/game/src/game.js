import { EventHandler } from "./event"
import { Screen } from "./render"

const oneSecond = 1000
export function Game(obj) {
  const screen = Screen(obj.width || 640, obj.height || 640, obj.srcElement)
  const scenesHandler= EventHandler()
  const scenes = new Map()
  let currentScene
  let running = false
  let frameId
  let then = performance.now()
  let pastTime = 0
  return {
    setScenesOnEvent: (...x) => (x(scenesHandler), scenesHandler.dispatch("*", scenes)),
    start:
      () => running === false ?
        (
          running = true,
          scenesHandler.dispatch("start", (x) => currentScene = x),
          frameId = requestAnimationFrame(loop)
        ) :
        -1,
    stop:
      () => running === true && frameId !== undefined ?
        (running = false, cancelAnimationFrame(frameId)) :
        -1
  }
  function loop(now) {
    if (!running) return
    const dt = now - then
    const frameWindow = oneSecond / obj.fps
    then = now
    while (pastTime >= frameWindow) {
      pastTime -= frameWindow
      update(dt)
      render(screen.renderer)
    }
    requestAnimationFrame(loop)
  }
  function update(dt) {
    currentScene && (currentScene.update(dt))
  }
  function render(renderer) {
    renderer.clear()
    currentScene && (currentScene.render(renderer))
  }
}

export function Scene(obj) {
  function update(dt) {
    obj.objects.forEach(x => update in x && x.update(dt))
  }
  function render(renderer) {
    obj.objects.forEach(x => render in x && x.render(dt))
  }
}

export function on(event, body) {
  return (x) => x.on(event, body)
}
