import { Scene } from "../core/Scene.js";
import { SignalManager } from "../utils/SignalManager.js";

export class MenuScene extends Scene {

    /**
     * 
     * @param {SignalManager} signalManager 
     */
  constructor(signalManager) {
    super('Menu');
    this.signalManager = signalManager;
  }

  enter() {
    console.log("MenuScene: enter");
    this.signalManager.on('keyDown', this.onKeyDown.bind(this));
  }

  exit() {
    this.signalManager.off('keyDown', this.onKeyDown.bind(this));
  }

  onKeyDown(event) {
    if (event === 'Enter') {
        this.signalManager.emit('change_scene','noide');
        console.log('Entrando al juego');
        
    }
  }
 
  render(ctx) {
    ctx.fillStyle = 'white';
    ctx.font = '20px Arial';
    ctx.fillText('Presiona ENTER para jugar', 100, 100);
  }
}
