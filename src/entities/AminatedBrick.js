import { Brick } from "./Brick.js";
import { AutoMoveComponent } from "../components/AutoMoveComponent.js";
import { ShooterComponent } from "../components/ShooterComponent.js";

export class AnimatedBrick extends Brick {
    constructor(x, y, signalManager, collisionManager, options = {}) {
        super(x, y, signalManager, collisionManager, options);
        this.type = 'animatedBrick';
        this.color = options.color ?? 'cyan';

        // Añadir componente de movimiento automático
        this.autoMover = new AutoMoveComponent(this, {
            speed: options.speed ?? 100
        });

        // Añadir componente de disparo
        this.shooter = new ShooterComponent(this, {
            minInterval: options.minInterval ?? 3,
            maxInterval: options.maxInterval ?? 6
        });
        this.addChild(this.shooter);
        this.addChild(this.autoMover);
    }

    onCollision(other, side) {
        super.onCollision(other, side);

        // Manejar colisión con paredes
        if (other.name === 'Wall') {
            this.autoMover.onWallCollision();
        }
    }

}