import { Node } from "./Node.js";

export class Scene extends Node {
  constructor(name, type) {
    super(name, type);
    this.nextScenes = new Map(); // clave -> clase o instancia
  }
  ready(){
    
  }

  enter() {
    // Se llama cuando la escena entra en juego
  }

  exit() {
    // Se llama cuando se deja la escena
  }

  update(dt) {
    super.update(dt);
    
    this.checkQueue();

  }

  render(ctx) {
    super.render(ctx);
  }

  addNextScene(trigger, sceneFactory) {
    this.nextScenes.set(trigger, sceneFactory);
  }

  getNextScene(trigger) {
    return this.nextScenes.get(trigger)?.();
  }

  checkQueue(){
      this.children = this.children.filter(child => !child.isDestroyed);
  }
}
