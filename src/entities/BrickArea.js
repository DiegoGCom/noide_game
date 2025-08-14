// BrickArea.js
import { CollisionManager } from "../core/CollisionManager.js";
import { Node } from "../core/Node.js";
import { CollisionLayers } from "../engine/CollisionLayers.js";
import { SignalManager } from "../utils/SignalManager.js";
import { AnimatedBrick } from "./AminatedBrick.js";
import { Brick } from "./Brick.js";

export class BrickArea extends Node {
  /**
   * 
   * @param {SignalManager} signalManager 
   * @param {CollisionManager} collisionManager 
   */
  constructor(signalManager, collisionManager) {
    super("BrickArea");
    this.bricks = [];

    this.rows = 1;
    this.cols = 8;
    this.brickWidth = 50;
    this.brickHeight = 20;
    this.gapX = 5;
    this.gapY = 5;
    this.offsetX = 20; // margen desde el borde izquierdo del canvas
    this.offsetY = 40; // margen desde arriba

    this.signalManager = signalManager;
    this.collisionManager = collisionManager;

    this.currentLevel = 5;
    this.totalLevels = 5;

    this.levelFunction = null;

    this.signalManager.on('new_level', this.onNewLevel.bind(this));
    this.signalManager.on('game_over', this.onGameOver.bind(this));
  }

  update(dt) {
    super.update(dt);
    this.checkQueue();
    this.checkBricks();
  }

  render(ctx) {
    super.render(ctx);
  }

  loadBricks() {
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        const x = this.offsetX + col * (this.brickWidth + this.gapX);
        const y = this.offsetY + row * (this.brickHeight + this.gapY);
        const brick = new Brick(x, y, this.signalManager, this.collisionManager);
        this.addChild(brick);
      }
    }
  }

  checkBricks() {

    if (this.children.length != 0) return;
    else {
      this.currentLevel++;
      this.currentLevel = this.currentLevel > this.totalLevels ? 1 : this.currentLevel
      this.signalManager.emit('level_up', this.currentLevel)
    }
  }

  checkQueue() {
    this.children = this.children.filter(child => !child.isDestroyed);
  }

  onNewLevel(data) {
    this.loadLayout(data.level);
    this.levelFunction = data.script;
    this.levelFunction?.(this.children);

  }

  loadLayout(layout) {
    this.children = []; // vaciar anteriores
    this.bricks = [];

    for (let row = 0; row < layout.length; row++) {
      for (let col = 0; col < layout[row].length; col++) {
        const symbol = layout[row][col];
        const x = this.offsetX + col * (this.brickWidth + this.gapX);
        const y = this.offsetY + row * (this.brickHeight + this.gapY);

        let brick = null;

        switch (symbol) {
          case "#":
            brick = new Brick(x, y, this.signalManager, this.collisionManager, {
              type: 'normal_brick',
              breakableByBall: true,
              breakableByBullet: true
            });
            break;

          case "S":
            brick = new Brick(x, y, this.signalManager, this.collisionManager, {
              type: 'steel',
              color: 'blue',
              breakableByBall: false,
              breakableByBullet: true
            });
            break;

          case "M":

            brick = new AnimatedBrick(x, y, this.signalManager, this.collisionManager, {
              layer: CollisionLayers.BRICK,
              mask: CollisionLayers.ALL
            });
            break;

          default:
            continue;
        }

        this.addChild(brick);
      }
    }

    this.children[0].setPowerUp();
    this.children[4]?.setPowerUp();

  }

  onGameOver() {
    console.log('Brick area on gameOver');
    
    this.currentLevel = 1;

    this.children.forEach(child => child.destroy());

    if(this.children.length===0) console.log('Todos los bricks destruidos');
    
    this.signalManager.emit('level_up', this.currentLevel);
    
    
  }


}
