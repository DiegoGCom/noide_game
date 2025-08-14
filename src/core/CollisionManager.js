import { CollisionComponent } from "../components/CollisionComponent.js";
import { SignalManager } from "../utils/SignalManager.js";

export class CollisionManager {
  /**
   * @param {SignalManager} signalManager
   */
  constructor(signalManager) {
    this.collidables = [];
    this.collidablesByLayer = new Map();
    this.signalManager = signalManager;

  }

  /**
   * @param {CollisionComponent} component
   */
  register(component) {
   
   // console.log(`Collider de ${component.parent.name} añadido en la capa ${component.layer}, colisiona con ${component.mask}`);
    this.collidables.push(component);

    const layer = component.layer;
    if (!this.collidablesByLayer.has(layer)) {
      this.collidablesByLayer.set(layer, []);
    }
    this.collidablesByLayer.get(layer).push(component);
  }

  /**
   * @param {CollisionComponent} component
   */
  unregister(component) {
    this.collidables = this.collidables.filter(c => c !== component);

    const layer = component.layer;
    if (this.collidablesByLayer.has(layer)) {
      const group = this.collidablesByLayer.get(layer);
      const idx = group.indexOf(component);
      if (idx !== -1) group.splice(idx, 1);
      if (group.length === 0) this.collidablesByLayer.delete(layer);
    }
  }

  update() {
    const layers = Array.from(this.collidablesByLayer.keys());

    for (let i = 0; i < layers.length; i++) {

      const layerA = layers[i];   
      if (!this.collidablesByLayer.has(layerA)) continue; // Verifica existencia

      const groupA = this.collidablesByLayer.get(layers[i]);

      // Comprobar colisiones dentro del mismo grupo
      this.checkGroupCollisions(groupA, true);

      for (let j = i; j < layers.length; j++) {
        const layerB = layers[j];
        if (!this.collidablesByLayer.has(layerB)) continue; // Verifica existencia

        const groupB = this.collidablesByLayer.get(layers[j]);
        this.checkCollisionsBetweenGroups(groupA, groupB, false);
      }
    }
  }


  checkGroupCollisions(group, sameGroup) {
    for (let i = 0; i < group.length; i++) {
      const a = group[i];
      if (!a.colliderEnabled) continue;

      const startIdx = sameGroup ? i + 1 : 0;
      for (let j = startIdx; j < group.length; j++) {
        const b = group[j];
        if (a.checkCollision(b)) {
          this.signalManager.emit("collision", { a, b });
         // console.log(`El elemento ${a.parent.name} colisiona con ${b.parent.name}`);
          
        }
      }
    }
  }

  /**
   * Comprueba colisiones entre dos grupos de componentes
   * @param {CollisionComponent[]} groupA
   * @param {CollisionComponent[]} groupB
   * @param {boolean} sameGroup - true si A y B son el mismo grupo
   */
  checkCollisionsBetweenGroups(groupA, groupB, sameGroup) {
    for (let i = 0; i < groupA.length; i++) {
      const a = groupA[i];
      if (!a.colliderEnabled) continue;

      const startIdx = sameGroup ? i + 1 : 0;
      for (let j = startIdx; j < groupB.length; j++) {
        const b = groupB[j];
        if (a.checkCollision(b)) {
          //console.log(`El elemento ${a.parent.name} choca con ${b.parent.name}`);
          
          this.signalManager.emit("collision", { a, b });
        }
      }
    }
  }
}
