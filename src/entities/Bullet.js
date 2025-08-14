import { GameObject } from "../core/GameObject.js";
import { CollisionComponent } from "../components/CollisionComponent.js";
import { CollisionLayers, createMask } from "../engine/CollisionLayers.js";

export class Bullet extends GameObject {

    constructor(x, y, signalManager, collisionManager, options={}) {

        super(x, y, 'Bullet');

        this.width = 4;
        this.height = 8;
        this.velocityY = options.velocityY ?? -200;
        this.layer = CollisionLayers.BULLET;
        this.mask =options.mask ?? CollisionLayers.MASK.BULLET; 

        this.collider = new CollisionComponent(this,
            collisionManager,
            this.width,
            this.height,
            this.layer,
            this.mask);
        this.addChild(this.collider);

        this.signalManager = signalManager;
        this.signalManager.on('game_over', this.onGameOver.bind(this));

    }
    update(dt) {
        this.position.y += this.velocityY * dt;

        super.update(dt);
    }
    render(ctx) {
        ctx.fillStyle = 'yellow';
        ctx.fillRect(this.position.x, this.position.y, this.width, this.height);

        super.render(ctx);
    }

    onCollision(other) {

        this.collider.disableCollider();
        this.destroy();

        /**@todo animación de explosión si es bloque? */
        /*         if (other.name === 'Brick') {
                    this.collider.disableCollider();
                    this.destroy();
                }
                if(other.name === 'TopWall'){
                    this.collider.disableCollider();
                    this.destroy();  
                } */
    }
    onGameOver(){
        this.destroy();
    }




}