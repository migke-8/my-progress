import { Game, on, Scene } from "./game";
import { GameObject, update } from "./object";

const game = Game()

game.setScenesOnEvent(on("start", Scene({
  objects: [
    GameObject(
      update(() => console.log("updating..."))
    )
  ]
})))
game.start()
