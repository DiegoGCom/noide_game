import { Node } from "../core/Node.js";

// CollisionComponent.js
export class CollisionComponent extends Node {
  constructor(parent, collisionManager, width, height) {
    super('CollisionComponent');
    this.parent = parent;
    this.width = width;
    this.height = height;
    this.collisionManager = collisionManager;
    this.colliderEnabled = true;
    this.collisionManager.register(this);
  }
  disableCollider() {
    this.colliderEnabled = false;
  }
  enableCollider() {
    this.colliderEnabled = true;
  }

  get bounds() {
    return {
      x: this.parent.position.x,
      y: this.parent.position.y,
      width: this.width,
      height: this.height
    };
  }

  checkCollision(other) {
    if (!this.colliderEnabled || !other.colliderEnabled) return false;

    if (this === other) return false;

    if (this._isOverlapping(other)) {
      const side = this.getCollisionSide(other);
      if (this.parent?.onCollision) {
        this.parent.onCollision(other.parent, side);
      }
      return true;
    }

    return false;
  }
  
  getCollisionSide(other) {
    const a = this.bounds;
    const b = other.bounds;

    const dx = (a.x + a.width / 2) - (b.x + b.width / 2);
    const dy = (a.y + a.height / 2) - (b.y + b.height / 2);
    const width = (a.width + b.width) / 2;
    const height = (a.height + b.height) / 2;

    const crossWidth = width * dy;
    const crossHeight = height * dx;

    if (Math.abs(dx) <= width && Math.abs(dy) <= height) {
      if (crossWidth > crossHeight) {
        return crossWidth > -crossHeight ? "bottom" : "left";
      } else {
        return crossWidth > -crossHeight ? "right" : "top";
      }
    }

    return null;
  }

  _isOverlapping(other) {
    const a = this.bounds;
    const b = other.bounds;

    return (
      a.x < b.x + b.width &&
      a.x + a.width > b.x &&
      a.y < b.y + b.height &&
      a.y + a.height > b.y
    );
  }


  onDestroy() {
    this.colliderEnabled = false;
    this.collisionManager.unregister(this);
  }

  onCollision(other) {
    // lógica de colisión personalizada
  }
}
