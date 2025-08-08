import { Node } from "../core/Node.js";

export class CannonNode extends Node {
    constructor(offsetX) {
        super();
        this.offsetX = offsetX; // Posición relativa al centro del paddle
        this.readyColor='#999';
        this.cannonColor='#444'
    }


    render(ctx) {
        if (!this.parent) return;

        const paddle = this.parent;
        const baseX = paddle.position.x + this.offsetX;
        const baseY = paddle.position.y;
        const baseW = 6;
        const topW = 4;
        const h = 12;

        ctx.fillStyle = this.cannonColor;
        ctx.fillRect(baseX - baseW, baseY - h, baseW * 2, h);
        ctx.fillStyle = this.readyColor;
        ctx.fillRect(baseX - topW, baseY - h - 6, topW * 2, 6);
    }

    prepareCannon(ready){
        this.readyColor=ready? 'red':'#999';
    }



}
