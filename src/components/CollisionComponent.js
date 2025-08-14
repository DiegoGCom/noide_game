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

    this.layer = Array.isArray(layer) ? createMask(...layer) : layer;
    this.mask  = Array.isArray(mask)  ? createMask(...mask)  : mask;

    this.collisionManager.register(this);
  }

  disableCollider() { this.colliderEnabled = false; }
  enableCollider()  { this.colliderEnabled = true;  }

  get bounds() {
    return {
      x: this.parent.position.x,
      y: this.parent.position.y,
      width: this.width,
      height: this.height
    };
  }

  // 0 = static (no se mueve), 1 = kinematic, 2 = dynamic
  getMovePriority() {
    if (this.parent?.bodyType === 'static')     return 0;
    if (this.parent?.bodyType === 'kinematic')  return 1;
    if (this.parent?.bodyType === 'dynamic')    return 2; // por defecto, dinámico
  }

  // Devuelve cuánto corrige cada uno (factorSelf, factorOther)
  decideMoveFactors(other) {
    const a = this.getMovePriority();
    const b = other.getMovePriority();

    // el más “grande” (número mayor) es el más movible
    if (a === b) {
      // dos dinámicos → mitad y mitad; dos estáticos → no mover (0,0)
      if (a === 0) return { factorSelf: 0, factorOther: 0 };
      return { factorSelf: 0.5, factorOther: 0.5 };
    }
    if (a > b) {
      // yo me muevo, el otro no
      return { factorSelf: 1, factorOther: 0 };
    } else {
      // se mueve el otro, yo no
      return { factorSelf: 0, factorOther: 1 };
    }
  }

  checkCollision(other) {
    if (!this.colliderEnabled || !other.colliderEnabled) return false;
    if (this === other) return false;
    if (!this.canCollideWith(other)) return false;

    if (!this._isOverlapping(other)) return false;

    const infoA = this.getCollisionInfo(other);
    const infoB = other.getCollisionInfo(this);

    if (!infoA.side || !infoB.side) return false;

    // Decidir quién se mueve (estático/kinemático/dinámico)
    const { factorSelf, factorOther } = this.decideMoveFactors(other);

    // Resolver penetración con un pequeño epsilon para evitar re-contacto por float
    const EPS = 0.001;

    if (factorSelf > 0) {
      this.resolvePenetration(infoA.side, infoA.penetrationX * factorSelf + EPS, infoA.penetrationY * factorSelf + EPS);
    }
    if (factorOther > 0) {
      other.resolvePenetration(infoB.side, infoB.penetrationX * factorOther + EPS, infoB.penetrationY * factorOther + EPS);
    }

    // Notificación a los owners
    if (typeof this.parent.onCollision === 'function') this.parent.onCollision(other.parent, infoA.side);
    if (typeof other.parent.onCollision === 'function') other.parent.onCollision(this.parent, infoB.side);

    return true;
  }

  canCollideWith(other) {
    return (this.mask & other.layer) !== 0 && (other.mask & this.layer) !== 0;
  }

  getCollisionInfo(other) {
    const a = this.bounds;
    const b = other.bounds;

    const overlapX1 = a.x + a.width  - b.x;          // penetración desde la izquierda
    const overlapX2 = b.x + b.width  - a.x;          // penetración desde la derecha
    const overlapY1 = a.y + a.height - b.y;          // desde arriba
    const overlapY2 = b.y + b.height - a.y;          // desde abajo

    const penetrationX = Math.min(overlapX1, overlapX2);
    const penetrationY = Math.min(overlapY1, overlapY2);

    let side = null;
    if (penetrationX > 0 && penetrationY > 0) {
      if (penetrationY < penetrationX) {
        side = (a.y < b.y) ? "top" : "bottom";
      } else {
        side = (a.x < b.x) ? "left" : "right";
      }
    }

    return { side, penetrationX, penetrationY };
  }

  // Aplica la corrección *al propio parent* en el eje de menor penetración
  resolvePenetration(side, penetrationX, penetrationY) {
    if (!side) return;

    switch (side) {
      case "left":
        // me colé por la izquierda del otro → me muevo a la izquierda
        this.parent.position.x -= penetrationX;
        break;
      case "right":
        this.parent.position.x += penetrationX;
        break;
      case "top":
        this.parent.position.y -= penetrationY;
        break;
      case "bottom":
        this.parent.position.y += penetrationY;
        break;
    }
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

  onCollision(/* other */) {
    // Implementar en el owner si se necesita
  }
}
