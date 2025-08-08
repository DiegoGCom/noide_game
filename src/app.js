import { Game } from "./Game.js";
import { CanvasManager } from "./core/CanvasManager.js";


document.addEventListener('DOMContentLoaded', () => {

    const canvasManager = new CanvasManager();

    const game = new Game(canvasManager);


    game.start();

});


