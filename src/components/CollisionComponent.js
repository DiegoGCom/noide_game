import { Node } from "../core/Node.js";
import { CollisionLayers, createMask } from "../engine/CollisionLayers.js";

export class CollisionComponent extends Node {
  constructor(parent, collisionManager, width, height, layer = CollisionLayers.DEFAULT, mask = CollisionLayers.ALL) {
    super('CollisionComponent');

    this.parent = parent;
    this.width = width;
    this.height = height;
    this.collisionManager = collisionManager;
    this.colliderEnabled = true;

    // Si layer o mask son arrays, creamos la máscara automáticamente
    this.layer = Array.isArray(layer) ? createMask(...layer) : layer;
    this.mask = Array.isArray(mask) ? createMask(...mask) : mask;

    this.collisionManager.register(this);

    // DEBUG opcional
    // console.log(`El elemento ${owner.name} está en la capa ${this.layer} y colisiona con la máscara ${this.mask}`);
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
    if (!this.canCollideWith(other)) return false;

    if (this._isOverlapping(other)) {
      const side = this.getCollisionSide(other);
      const otherSide = other.getCollisionSide(this); // Corregido nombre

      // Notificación segura bidireccional
      if (typeof this.parent.onCollision === 'function') {
        this.parent.onCollision(other.parent, side);
      }
      if (typeof other.parent.onCollision === 'function') {
        other.parent.onCollision(this.parent, otherSide);
      }
      return true;
    }
    return false;
  }

  canCollideWith(other) {
    // Unidireccional: nuestra máscara debe incluir la capa del otro
    // y su máscara debe incluir nuestra capa
    return (this.mask & other.layer) !== 0 && (other.mask & this.layer) !== 0;
  }

  getCollisionSide(other) {
    const a = this.bounds;
    const b = other.bounds;

    // Cálculo de penetración en cada eje
    const dx = Math.min(a.x + a.width - b.x, b.x + b.width - a.x);
    const dy = Math.min(a.y + a.height - b.y, b.y + b.height - a.y);

    // Determinamos el eje de menor penetración
    if (Math.min(dx, dy) > 0) {
      if (dy < dx) {
        return (a.y < b.y) ? "top" : "bottom";
      } else {
        return (a.x < b.x) ? "left" : "right";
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
    // Implementar en el owner si se necesita
  }
}
