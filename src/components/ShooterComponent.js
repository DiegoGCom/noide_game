import { Node } from "../core/Node.js";
import { CollisionLayers } from "../engine/CollisionLayers.js";
import { Bullet } from "../entities/Bullet.js";

export class ShooterComponent extends Node {
    constructor(entity, options = {}) {
        super();
        this.entity = entity;
        this.minInterval = options.minInterval ?? 2; // segundos
        this.maxInterval = options.maxInterval ?? 5; // segundos
        this.nextShotTime = 0;
        this.active = true;
        this.resetTimer();
    }

    update(dt) {
        if (!this.active) return;
        
        this.nextShotTime -= dt;
        if (this.nextShotTime <= 0) {
            this.fireBullet();
            this.resetTimer();
        }
        
        super.update(dt);
    }

    resetTimer() {
        // Tiempo aleatorio entre minInterval y maxInterval
        this.nextShotTime = this.minInterval + Math.random() * (this.maxInterval - this.minInterval);
    }

    fireBullet() {
        if (!this.entity.parent) return; // Asegurarse que está en el árbol de escena
        
        const x = this.entity.position.x + this.entity.width / 2 - 2; // Centrar bala
        const y = this.entity.position.y + this.entity.height;
        
        const bullet = new Bullet(
            x, 
            y, 
            this.entity.signalManager, 
            this.entity.collisionManager,
            {
                velocityY:200,
                mask:CollisionLayers.MASK.ENEMY_BULLET
            }
        );
        
        this.entity.getRoot().addChild(bullet);
    }

    stop() {
        this.active = false;
    }

    start() {
        this.active = true;
        this.resetTimer();
    }

    setInterval(min, max) {
        this.minInterval = min;
        this.maxInterval = max;
        this.resetTimer();
    }
}