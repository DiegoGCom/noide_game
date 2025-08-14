import { Node } from "./Node.js";

export class GameObject extends Node{

    constructor(x,y,name='GameObject'){
        super(name);
        this.position = {x,y};
        this.rotation = 0;
        this.scale = {x:1, y:1};
        this.isDestroyed = false;
        this.layer=null;
        this.mask=null;
        this.bodyType='static';
        this.gameObjectsBodyTypes={
            STATIC: 'static',       //nunca se mueve (Walls/Bricks).
            KINEMATIC:'kinematic',  //se mueve solo si choca con algo estático (Paddle contra paredes), pero no contra dinámicos (Paddle vs Ball).
            DYNAMIC:'dynamic'       //siempre es el candidato a moverse
        }
    }
    ready(){

    }

    update(dt){
        super.update(dt);
    }
    /**
     * 
     * @param {CanvasRenderingContext2D} ctx 
     */
    render(ctx){
        super.render(ctx);
    }

    onResize(bounds){

    }
}