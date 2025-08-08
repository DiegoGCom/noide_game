import { CollisionComponent } from "../components/CollisionComponent.js";
import { SignalManager } from "../utils/SignalManager.js";

export class CollisionManager {
  /**
   * 
   * @param {SignalManager} signalManager 
   */
  constructor(signalManager) {
    this.collidables = [];
    this.signalManager = signalManager;
  }

  register(component) {
    this.collidables.push(component);
  }

  unregister(component) {
    this.collidables = this.collidables.filter(c => c !== component);
  }

  update() {
    for (let i = 0; i < this.collidables.length; i++) {
      for (let j = i + 1; j < this.collidables.length; j++) {
        /**
         * @type {CollisionComponent}
         */
        const a = this.collidables[i];
        /**
        * @type {CollisionComponent}
        */
        const b = this.collidables[j];
        
        if (!a.colliderEnabled || !b.colliderEnabled) continue;

        if (a.checkCollision(b)) {
          this.signalManager.emit('collision', { a, b });
          a.parent.onCollision?.(b.parent);
          b.parent.onCollision?.(a.parent);
        }
      }
    }
  }
}
