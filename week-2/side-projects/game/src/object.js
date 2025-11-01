export function GameObject(...mods) {
  const components = new Map()
  mods.forEach(x => x(components))
  return new Array(components.entries).reduce((x, y) => ({
    ...x,
    ...y,
    prototype: {
      ...x.prototype,
      ...y.prototype
    }
  }))
}
export function update(body) {
  return (x) => x.set("update", body)
}
export function render(body) {
  return (x) => x.set("render", body)
}
