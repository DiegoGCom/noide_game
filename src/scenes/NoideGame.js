import { CollisionManager } from "../core/CollisionManager.js";
import { Scene } from "../core/Scene.js";
import { Ball } from "../entities/Ball.js";
import { BrickArea } from "../entities/BrickArea.js";
import { Paddle } from "../entities/Paddle.js";
import { Wall } from "../entities/Wall.js";
import { LevelManager } from "../utils/LevelManager.js";
import { SignalManager } from "../utils/SignalManager.js";

export class NoideGame extends Scene {

    /**
     * @param {CollisionManager} collisionManager 
     * @param {SignalManager} signalManager 
     */
    constructor(canvas, type, signalManager, collisionManager) {
        super('NoideGame', type);
        this.signalManager = signalManager;
        this.collisionManager = collisionManager;
        this.canvas = canvas;

        //Entidades
        this.levelManager = new LevelManager(signalManager);
        this.paddle = new Paddle(100, this.canvas.height - 30, this.signalManager, this.collisionManager);
        this.leftWall = new Wall(0, 0, 10, canvas.height, this.collisionManager, "Wall");
        this.rightWall = new Wall(canvas.width - 10, 0, 10, canvas.height, this.collisionManager, "Wall");
        this.topWall = new Wall(0, 0, canvas.width, 10, this.collisionManager, "TopWall");
        this.floorWall = new Wall(0, this.canvas.height + 50, canvas.width, 10, this.collisionManager, "Floor");
        this.ball = new Ball(canvas.width / 2, canvas.height / 2, this.collisionManager, this.signalManager);
        this.brickArea = new BrickArea(this.signalManager, this.collisionManager);


        this.addChild(this.paddle);
        this.addChild(this.leftWall);
        this.addChild(this.rightWall);
        this.addChild(this.topWall);
        this.addChild(this.floorWall);
        this.addChild(this.brickArea);
        this.addChild(this.ball);

        /* signalManager.on('game_over', this.ready.bind(this)); */
    }

    ready(){

        this.children.forEach(child => {
            child.ready?.()
        });
        console.log('Cargando noide game');
        
    }


}