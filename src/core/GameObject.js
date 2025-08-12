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