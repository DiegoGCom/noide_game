import { CollisionComponent } from "../components/CollisionComponent.js";
import { GameObject } from "../core/GameObject.js";
import { CollisionLayers, createMask } from "../engine/CollisionLayers.js";
import { Shape } from "../utils/Shape.js";

export class PowerUp extends GameObject {

    constructor(x, y, signalManager, collisionManager) {

        super(x, y, 'PowerUp');

        this.width = 8;
        this.height = 8;
        this.velocityY = 100; // velocidad descendente
        this.radius = 8;
        this.collected = false;
        this.bodyType=this.gameObjectsBodyTypes.DYNAMIC;

        //----Colliders-------------------------
        this.layer = CollisionLayers.POWER_UP;
        this.mask = CollisionLayers.MASK.POWER_UP;

        this.collider = new CollisionComponent(
            this,
            collisionManager,
            this.width,
            this.height,
            this.layer,
            this.mask
        );
        this.addChild(this.collider);
        //-------------------------------------

        this.signalManager = signalManager;
        this.signalManager.on('game_over', this.onDestroy.bind(this));

    }
    update(dt) {
        this.position.y += this.velocityY * dt;

        super.update(dt);
    }
    render(ctx) {

        Shape.circle(ctx, this.position.x, this.position.y, this.radius, 'lightgreen')
        super.render(ctx);
    }

    onCollision(other) {
        if (other.name === "Paddle" || other.name === 'Floor') this.destroy();
    }
    onGameOver() {
        this.destroy();
    }

}