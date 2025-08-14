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
    this.parent.colliding = false;
    if ((key === 'a' && this.velocityX < 0) || (key === 'd' && this.velocityX > 0)) {
      this.velocityX = 0;
    }
  }

  update(dt) {
    // Movimiento provisional
    let nextX = this.entity.position.x + this.velocityX * dt;

    // Limitar a los bordes del canvas
    const minX = 0;
    const maxX = this.entity.parent.width - this.entity.width; // ancho del nivel o canvas

    // Clamp para evitar que salga
    if (nextX < minX) nextX = minX;
    if (nextX > maxX) nextX = maxX;

    this.entity.position.x = nextX;
  }


  setMovementCondition(fn) {
    this.canMove = fn;
  }

}
