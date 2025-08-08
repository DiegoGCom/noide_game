import { GameObject } from "../core/GameObject.js";
import { CollisionComponent } from "../components/CollisionComponent.js";

export class Bullet extends GameObject {

    constructor(x, y, signalManager, collisionManager) {

        super(x, y, 'Bullet');

        this.width = 4;
        this.height = 8;
        this.velocityY = -200; // velocidad ascendente

        this.collider = new CollisionComponent(this, collisionManager, this.width, this.height);
        this.addChild(this.collider);

        this.signalManager = signalManager;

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
        /**@todo animación de explosión si es bloque? */
        if (other.name === 'Brick') {
            this.collider.disableCollider();
            this.destroy();
        }
        if(other.name === 'TopWall'){
            this.collider.disableCollider();
            this.destroy();  
        }
    }




}