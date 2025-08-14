import { SignalManager } from "./SignalManager.js";

// /core/SceneManager.js
export class SceneManager {
  /**
   * 
   * @param {SignalManager} signalManager 
   */
  constructor(signalManager) {
    this.signalManager = signalManager;
    this.factories = {};
    this.currentScene = null;

    this.signalManager.on("change_scene", (sceneName) => {
      this.changeScene(sceneName);
    });
    this.signalManager.on('keyDown', this.onKeyDown.bind(this));
  }

  addScene(name, factoryFn) {
    this.factories[name] = factoryFn();
  }

  changeScene(name) {
    const factory = this.factories[name];
    if (!factory) {
      console.warn(`No existe la escena "${name}"`);
      return;
    }
    this.currentScene = factory;

    this.currentScene.exit?.()

    this.currentScene.enter();
    this.currentScene.ready?.();
    console.log(`Cambiando a escena ${this.currentScene.name}`);

  }

  update(dt) {
    this.currentScene?.update?.(dt);
  }

  render(ctx, isPaused) {
    this.currentScene?.render?.(ctx);
    if (isPaused && this.currentScene.name==='NoideGame') {
      ctx.fillStyle = 'white';
      ctx.font = '20px Arial';
      ctx.fillText('Pause', 200, 200);
      ctx.font = '10px Arial';
      ctx.fillText('Presiona Esc para reanudar', 170, 230);
    }

  }
  onKeyDown(key) {

    if (this.currentScene.name === 'GameOver') this.changeScene('menu');
    if (this.currentScene.name != 'Menu') return
    else if (key === 'Enter') this.changeScene('noide')

  }

}
