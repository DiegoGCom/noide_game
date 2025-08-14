import { Scene } from "../core/Scene.js";
import { SignalManager } from "../utils/SignalManager.js";

export class GameOverScene extends Scene {

    /**
     * 
     * @param {SignalManager} signalManager 
     */
    constructor(signalManager) {
        super('GameOver');
        this.signalManager = signalManager;
    }

    enter() {
        
    }

    exit() {

    }

    onKeyDown(event) {
    }

    render(ctx) {
        ctx.fillStyle = 'white';
        ctx.font = '20px Arial';
        ctx.fillText('Game Over', 200, 200);
    }
}
