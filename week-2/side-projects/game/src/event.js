export function EventHandler() {
  const events = new Map()

  return {
    dispatch: (event, data) => event==="*"?events.forEach((x) => x(data)):events.get(event)(data),
    on: (event, listener) => events.set(event, listener)
  }
}
