import { GameObject } from "../core/GameObject.js";
import { CollisionComponent } from "../components/CollisionComponent.js";
import { CollisionManager } from "../core/CollisionManager.js";
import { SignalManager } from "../utils/SignalManager.js";
import { CollisionLayers, createMask } from "../engine/CollisionLayers.js";
import { Random } from "../utils/Random.js";

export class Ball extends GameObject {
    /**
     * @param {CollisionManager} collisionManager 
     * @param {SignalManager} signalManager 
     */
    constructor(x, y, collisionManager, signalManager) {
        super(x, y, 'Ball');

        this.initialX = x;
        this.initialY = y;

        this.radius = 5;
        this.velocity = { x: 0, y: 0 };
        this.bodyType=this.gameObjectsBodyTypes.DYNAMIC;

        //------Componente collider ----------------
        // Definimos capa y máscara usando createMask para flexibilidad
        this.layer = CollisionLayers.BALL;
        this.mask = CollisionLayers.MASK.BALL;

        this.collider = new CollisionComponent(this,
            collisionManager,
            this.radius * 2,
            this.radius * 2,
            this.layer,
            this.mask);

        this.addChild(this.collider);

        //--------------------------------------

        signalManager.on('keyDown', this.onKeyDown.bind(this));
        signalManager.on('level_up', this.onLevelUp.bind(this));
        signalManager.on('game_over', this.ready.bind(this));

        this.color = 'white';

        this.pausedBall = true;
        this.readyToLaunch = true;
    }
    ready() {
        this.velocity = { x: 0, y: 0 };
        this.pausedBall = true;
        this.readyToLaunch = false;
        this.position.x = this.initialX;
        this.position.y = this.initialY;
        setTimeout(() => {
            this.readyToLaunch = true;
        }, 1000);
    }

    update(dt) {
        super.update(dt);

        this.position.x += this.velocity.x * dt;
        this.position.y += this.velocity.y * dt;
    }

    render(ctx) {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.position.x + this.radius, this.position.y + this.radius, this.radius, 0, Math.PI * 2);
        ctx.fill();
        super.render?.(ctx);
    }

    onCollision(other, side) {

        this.paddleCollision(other);
        this.brickCollision(other, side);
        this.wallCollision(other);
        this.floorCollision(other);

    }

    onKeyDown(key) {
        if (this.pausedBall && this.readyToLaunch) {
            const direction = Random.getRandomInRange(150, 200);
            this.velocity.x = direction;
            this.velocity.y = direction * -1;
            this.pausedBall = false;
        }
    }

    paddleCollision(other) {
        if (other.name === 'Paddle') {
            const paddleCenter = other.position.x + other.width / 2;
            const ballCenter = this.position.x + this.radius;
            const offset = (ballCenter - paddleCenter) / (other.width / 2); // valor entre -1 y 1

            const angle = offset * (Math.PI / 3); // máx ±60º
            const speed = Math.sqrt(this.velocity.x ** 2 + this.velocity.y ** 2);
            this.velocity.x = speed * Math.sin(angle);
            this.velocity.y = -speed * Math.cos(angle);
        }
    }

    brickCollision(other, side) {
        if (other.name !== 'Brick') return;

        // Velocidad máxima permitida (píxeles/segundo)
        const speedLimit = 400;

        // Calcula velocidad total actual (magnitud del vector velocidad)
        const speed = Math.sqrt(this.velocity.x ** 2 + this.velocity.y ** 2);

        // Función auxiliar para invertir y, si no se ha llegado al límite, aumentar velocidad
        const bounce = (axis) => {
            if (speed < speedLimit) {
                this.velocity[axis] *= -1.1; // invertir y aumentar 10%
            } else {
                this.velocity[axis] *= -1; // solo invertir
            }
        };

        if (side === 'left' || side === 'right') {
            bounce('x');
            //console.log(`Colisión lateral - Velocidad total: ${Math.sqrt(this.velocity.x ** 2 + this.velocity.y ** 2).toFixed(2)}`);
        }
        else if (side === 'top' || side === 'bottom') {
            bounce('y');
            //console.log(`Colisión vertical - Velocidad total: ${Math.sqrt(this.velocity.x ** 2 + this.velocity.y ** 2).toFixed(2)}`);
        }
    }



    wallCollision(other) {
        if (other.name === 'Wall') {
            // rebote horizontal
            this.velocity.x *= -1;
        }
        if (other.name === 'TopWall') {
            // rebote horizontal
            this.velocity.y *= -1;
        }

    }

    floorCollision(other) {
        if (other.name === 'Floor') {
            this.velocity = { x: 0, y: 0 };
            this.pausedBall = true;
            this.readyToLaunch = false;
            this.position.x = this.initialX;
            this.position.y = this.initialY;


            setTimeout(() => {
                this.readyToLaunch = true;
            }, 1000);
        }
    }
    onLevelUp() {

        this.ready();

    }

}
