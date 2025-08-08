import { CollisionComponent } from "../components/CollisionComponent.js";
import { GameObject } from "../core/GameObject.js";
import { Shape } from "../utils/Shape.js";

export class PowerUp extends GameObject{

        constructor(x, y, signalManager, collisionManager) {
    
            super(x, y, 'PowerUp');
    
            this.width = 8;
            this.height = 8;
            this.velocityY = 100; // velocidad descendente
            this.radius = 8;
            this.collected=false;

            this.collider = new CollisionComponent(this, collisionManager, this.width, this.height);
            this.addChild(this.collider);
    
            this.signalManager = signalManager;
    
        }
        update(dt) {
            this.position.y += this.velocityY * dt;
    
            super.update(dt);
        }
        render(ctx) {

            Shape.circle(ctx,this.position.x, this.position.y, this.radius, 'lightgreen')
            super.render(ctx);
        }
     
        onCollision(other) {
            if(other.name ==="Paddle" || other.name==='Floor') this.destroy();
        }

}