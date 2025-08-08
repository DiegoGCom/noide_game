// BrickArea.js
import { CollisionManager } from "../core/CollisionManager.js";
import { Node } from "../core/Node.js";
import { SignalManager } from "../utils/SignalManager.js";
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

    this.currentLevel = 0;
    this.totalLevels = 3;

    this.levelFucntion = null;

    signalManager.on('new_level', this.onNewLevel.bind(this));
    this.signalManager.emit('level_up', this.currentLevel)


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
    this.levelFucntion = data.script;
    this.levelFucntion?.(this.children);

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
            brick = new Brick(x, y, this.signalManager, this.collisionManager);
            break;
          // En el futuro podrías tener:
          // case "M": brick = new MovingBrick(...); break;
          // case "T": brick = new ShootingBrick(...); break;
          default:
            continue;
        }

        this.addChild(brick);
        /**@type {Brick} */

      }

    }

    this.children[layout.length].setPowerUp();
  }


}
