// Brick.js
import { GameObject } from "../core/GameObject.js";
import { CollisionComponent } from "../components/CollisionComponent.js";
import { PowerUp } from "./PowerUp.js";
import { CollisionLayers } from "../engine/CollisionLayers.js";

export class Brick extends GameObject {
    constructor(x, y, signalManager, collisionManager, options = {}) {
        super(x, y, 'Brick');
        this.width = 50;
        this.height = 20;
        this.color = options.color ?? 'white';
        this.opacity = 1;
        this.velocityY = 1;
        this.isDying = false;
        this.locked = false;
        this.hasPowerUp = false;
        this.isStatic=true;

        this.type = options.type ?? 'normalBrick';
        // Usar capa BRICK por defecto, pero permitir override
        const layer = options.layer ?? CollisionLayers.BRICK;
        const mask = options.mask ?? CollisionLayers.MASK.BRICK;

        this.collider = new CollisionComponent(this,
            collisionManager,
            this.width,
            this.height,
            layer,
            mask);

        this.addChild(this.collider);

        this.signalManager = signalManager;
        this.collisionManager = collisionManager;
    }

    update(dt) {

        this.dieAnimation(dt);
        super.update(dt);

    }


    render(ctx) {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
        ctx.restore();

        super.render(ctx);
    }

    //----Colisiones---------------------//

    onCollision(other, side) {

        if (this.isDying) return; // no volver a colisionar
        if (this.locked) return;
        this.onBallCollision(other);
        this.onBulletCollision(other);

    }

    onBulletCollision(other) {

        if (other.name === 'Bullet') {
            this.markToDestroy();
        }
    }

    onBallCollision(other) {
        if (this.type === 'steel') return;
        if (other.name === 'Ball') {
            this.markToDestroy();
        }
    }
    onWallCollision(other) {

    }

    //-----------------------------------//

    markToDestroy() {
        this.collider.disableCollider();
        this.isDying = true;
        this.velocityY = 80; // píxeles por segundo
        this.signalManager.emit('BrickCollision', 10);
        this.dropPowerUp();
    }

    dieAnimation(dt) {
        if (this.isDying) {
            this.position.y += this.velocityY * dt;
            this.opacity -= 0.5 * dt; // fade en 1 segundo

            //Se destruye el bloque
            if (this.opacity <= 0.1) {
                this.destroy();
            }
        }
    }

    lock() {
        this.color = 'red';
        this.locked = true;
    }

    unlock() {
        this.color = 'lightgreen';
        this.locked = false;
    }

    dropPowerUp() {
        if (this.hasPowerUp) {
            const x = this.position.x + this.width / 2;
            const y = this.position.y + this.height / 2;
            const powerUp = new PowerUp(x, y, this.signalManager, this.collisionManager);
            this.getRoot().addChild(powerUp);
        }
    }

    setPowerUp() {
        this.hasPowerUp = true;
    }
}
