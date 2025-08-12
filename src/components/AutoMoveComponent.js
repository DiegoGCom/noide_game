import { Node } from "../core/Node.js";

export class AutoMoveComponent extends Node {

    constructor(entity, options={}) {
        super();
        this.entity = entity;
        this.velocityX = options.speed ?? 100;
        this.direction=-1;
        this.active= true;


    }
    update(dt){
        if(!this.active) return;

        this.moveAndBounce(dt);
        super.update(dt);

    }

    moveAndBounce(dt) {

        this.entity.position.x += this.velocityX * this.direction * dt;

    }

    onWallCollision(){
        
            this.direction*= -1;
        
    }

    stop(){
        this.active = false;
    }

    start(){
        this.active = true;
    }

    setSpeed(speed){
        this.velocityX = speed;
    }
}