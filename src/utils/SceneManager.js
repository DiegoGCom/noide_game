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
  }

  addScene(name, factoryFn) {
    this.factories[name] = factoryFn;
  }

  changeScene(name) {
    const factory = this.factories[name];
    if (!factory) {
      console.warn(`No existe la escena "${name}"`);
      return;
    }

    if (this.currentScene?.destroy) {
        this.currentScene.exit?.()
      this.currentScene.destroy();
    }

    this.currentScene = factory();
    this.currentScene.enter();
  }

  update(dt) {
    this.currentScene?.update?.(dt);
  }

  render(ctx) {
    this.currentScene?.render?.(ctx);
  }
}
