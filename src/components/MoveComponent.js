import { Node } from "../core/Node.js";

export class MovementComponent extends Node {

  constructor(entity, signalManager, speed = 300) {
    super('MovementComponent');
    this.entity = entity;
    this.speed = speed;
    this.velocityX = 0;
    this.canMove = null;

    signalManager.on('keyDown', this.onKeyDown.bind(this));
    signalManager.on('keyUp', this.onKeyUp.bind(this));
  }

  onKeyDown(key) {
    if (key === 'a') this.velocityX = -this.speed;
    if (key === 'd') this.velocityX = this.speed;
  }

  onKeyUp(key) {
    if ((key === 'a' && this.velocityX < 0) || (key === 'd' && this.velocityX > 0)) {
      this.velocityX = 0;
    }
  }

  update(dt) {
    this.entity.position.x += this.velocityX * dt;
  }

  setMovementCondition(fn) {
    this.canMove = fn;   
  }

}
