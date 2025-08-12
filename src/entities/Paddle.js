import { CollisionComponent } from "../components/CollisionComponent.js"
import { MovementComponent } from "../components/MoveComponent.js";
import { CannonNode } from "./Cannon.js";
import { GameObject } from "../core/GameObject.js";
import { Bullet } from "./Bullet.js";
import { SignalManager } from "../utils/SignalManager.js";
import { CollisionManager } from "../core/CollisionManager.js";
import { CollisionLayers, createMask } from "../engine/CollisionLayers.js";

export class Paddle extends GameObject {

    /**
     *  
     * @param {SignalManager} signalManager 
     * @param {CollisionManager} collisionManager 
     */

    constructor(x, y, signalManager, collisionManager) {
        super(x, y, 'Paddle');
        this.width = 60;
        this.height = 10;

        this.color = 'gray';
        this.blockedSides = { left: false, right: false };
        this.movement = new MovementComponent(this, signalManager, 500);

        this.layer = CollisionLayers.PADDLE;
        this.mask = CollisionLayers.MASK.PADDLE;

        this.collider = new CollisionComponent(
            this,
            collisionManager,
            this.width,
            this.height,
            this.layer,
            this.mask);

        this.hitCounter = 0;
        this.ammo = 0;
        this.activeCannon = 'left';

        this.signalManager = signalManager;
        this.collisionManager = collisionManager;

        this.signalManager.on('keyDown', this.onKeyDown.bind(this));

        this.hasPowerUp = false;
        this.leftCannon=null;
        this.rightCannon=null;
        this.totalCannons = 0;
        this.completeCanonSetup = false;

        this.addChild(this.movement);
        this.addChild(this.collider);

    }

    update(dt) {
        super.update(dt);

    }

    render(ctx) {

        ctx.fillStyle = this.color;
        ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
        super.render?.(ctx);

    }

    //----Colisiones---------------------

    onCollision(other) {
        this.onWallCollision(other);
        this.onBallCollision(other);
        this.onPowerUpCollision(other);

    }

    onWallCollision(other) {
        if (other.name === "Wall") {

            // Detener movimiento o ajustar posición si es necesario
            this.position.x = other.position.x < this.position.x
                ? other.position.x + other.width // pared izquierda
                : other.position.x - this.width; // pared derecha
        }

    }

    onBallCollision(other) {
        if (other.name === 'Ball' && this.totalCannons > 0) {
            this.hitCounter++;
            if (this.hitCounter >= 3) {
                this.hitCounter = 0;
                this.ammo++;
                console.log('Munición +1', ` Total Municion ${this.ammo}`);
                if(this.leftCannon && !this.rightCannon) this.leftCannon.prepareCannon(true);
                if (this.totalCannons == 2) this.prepareCannons();
                this.signalManager.emit('ammochange', this.ammo);
            }
        }
    }
    onPowerUpCollision(other) {
        if (other.name === 'PowerUp' && !other.collected) {
            other.collected = true;
            if (!this.completeCanonSetup) {
                this.addCannons();
            }else{
                this.ammo+=3;
                this.signalManager.emit('ammochange', this.ammo);
            }
        }


    }
    //-----------------------------------


    addCannons() {
        if (this.completeCanonSetup) return;

        if (this.totalCannons === 0) {
            const leftOffset = 0; // o algo como -this.width / 2 + 10 si trabajas con anclajes
            this.leftCannon = new CannonNode(leftOffset);
            this.ammo+=3;
            this.leftCannon.prepareCannon(true);
            this.addChild(this.leftCannon);
        }
        if (this.totalCannons === 1) {
            const rightOffset = this.width;
            this.rightCannon = new CannonNode(rightOffset);
            this.ammo+=3;
            this.addChild(this.rightCannon);
            this.completeCanonSetup = true;
        }
        this.totalCannons++;


    }


    fireBullet() {
        if (this.ammo <= 0) return;

        const cannonNode = this.children.find(child =>
            child instanceof CannonNode && child.offsetX === (this.activeCannon === 'left' ? 0 : this.width)
        );

        if (!cannonNode) return;

        const x = this.position.x + cannonNode.offsetX - 2; // centrar bala
        const y = this.position.y - 10;

        const bullet = new Bullet(x, y, this.signalManager, this.collisionManager);
        this.parent.addChild(bullet);

        // alternar cañón
        if (this.totalCannons > 1) {
            this.activeCannon = this.activeCannon === 'left' ? 'right' : 'left';
            this.ammo--;
            this.prepareCannons();
            this.signalManager.emit('ammochange', this.ammo);
        } else {
            this.ammo--;
            cannonNode.prepareCannon(this.ammo!=0);
            this.signalManager.emit('ammochange', this.ammo);
        }
    }

    onKeyDown(key) {
        if (key === 'w') this.fireBullet();
    }

    //Cambia el cañon que va a disparar
    prepareCannons() {
        const cannons = {
            left: this.leftCannon,
            right: this.rightCannon
        };

        for (const [side, cannon] of Object.entries(cannons)) {
            const ready = this.activeCannon === side && this.ammo > 0;
            cannon.prepareCannon(ready);
        }
    }

}