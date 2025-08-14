
import { CanvasManager } from "./core/CanvasManager.js";
import { CollisionManager } from "./core/CollisionManager.js";
import { createSceneMap } from "./scenes/SceneRegistry.js";
import { InputManager } from "./utils/InputManager.js";
import { SceneManager } from "./utils/SceneManager.js";
import { SignalManager } from "./utils/SignalManager.js";
import { UIManager } from "./utils/UIManager.js";

export class Game {
    /**
     * 
     * @param {CanvasManager} canvasManager 
     */
    constructor(canvasManager) {

        this.canvasManager = canvasManager;
        this.canvas = canvasManager.element;
        this.ctx = this.canvas.getContext('2d');
        this.lastTime = 0;
        this.isPaused = false;
        this.scenes = new Map();

        //Controladores
        this.signalManager = new SignalManager();
        this.collisionManager = new CollisionManager(this.signalManager);
        this.inputManager = new InputManager(this.signalManager);
        this.uiManager = new UIManager(this.signalManager);
        this.canvasManager.setupSignalManager(this.signalManager);

        //Señales
        this.signalManager.on("keyDown", this.onKeyDown.bind(this));
        // this.signalManager.on('resize_canvas', this.onResizeCanvas.bind(this));
        window.addEventListener('resize', () => canvasManager.resizeCanvas());

        this.signalManager.on('game_over', this.onGameOver.bind(this));
        this.signalManager.on('level_up', this.delayGame.bind(this));

        this.prepareDocumentListeners();
        this.prepareScenes(this.canvas);

    }
    togglePause() {
        this.isPaused = !this.isPaused;
        console.log(this.isPaused ? "Juego pausado" : "Juego reanudado");
    }

    start() {
        requestAnimationFrame(this.loop.bind(this));
    }

    loop(time) {
        if (!this.lastTime) this.lastTime = time;
        const delta = (time - this.lastTime) / 1000;
        this.lastTime = time;

        if (!this.isPaused) {
            this.update(delta);
            this.collisionManager.update();
        }

        this.render();

        requestAnimationFrame(this.loop.bind(this));
    }


    update(dt) {
        this.sceneManager.update(dt);
    }

    render() {

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.sceneManager.render(this.ctx, this.isPaused);

    }

    prepareScenes(canvas) {
        //Escenas
        this.sceneManager = new SceneManager(this.signalManager);
        this.sceneMap = createSceneMap(canvas, this.signalManager, this.collisionManager);

        for (const [name, factory] of this.sceneMap) {
            this.sceneManager.addScene(name, factory);
        }

        this.sceneManager.changeScene('menu');
    }

    onKeyDown(key) {
        if (key === "Escape") {
            this.togglePause();
        }

    }

    prepareDocumentListeners() {
        document.addEventListener("visibilitychange", () => {
            if (document.hidden && !this.isPaused) {
                this.togglePause();
            }
        });

    }
    onResizeCanvas() {
        this.pauseGame();
    }
    pauseGame() {
        this.isPaused = true;
    }
    resumeGame() {
        setTimeout(() => {
            this.isPaused = false;
        }, 1000);
    }
    delayGame(){
        this.pauseGame();
        setTimeout(()=> this.isPaused=false, 2000);
    }
    onGameOver() {

        this.sceneManager.changeScene('gameover');
    }

}