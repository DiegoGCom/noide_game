import { SignalManager } from "../utils/SignalManager.js";
import { WorldBounds } from "./WorldBounds.js";

export class CanvasManager {

    constructor() {
        /**
         * @type {HTMLCanvasElement} canvas
         */
        this.canvas = document.querySelector('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.resizeCanvas();
        this.signalManager=null;

    }
    /**
     * 
     * @param {SignalManager} signalManager 
     */
    setupSignalManager(signalManager){
        this.signalManager=signalManager;
    }

    clear() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    resizeCanvas() {
        const dpr = window.devicePixelRatio || 1;

        // Tamaño lógico del canvas (en CSS)
        const displayWidth = this.canvas.clientWidth;
        const displayHeight = this.canvas.clientHeight;

        // Ajustar el tamaño real del this.canvas para tener más píxeles
        this.canvas.width = displayWidth * dpr;
        this.canvas.height = displayHeight * dpr;

        this.ctx.setTransform(1, 0, 0, 1, 0, 0); // reset transform
        this.ctx.scale(dpr, dpr); // escalar para que se vea nítido

        WorldBounds.update(this.canvas);

        console.log('Redimensionando canvas');
        
        if(this.signalManager) this.signalManager.emit('resize_canvas', this.bounds);

    }

    getContext() {
        return this.ctx;
    }

    get bounds() {
        return {
            left: 0,
            top: 0,
            right: this.width,
            bottom: this.height
        };
    }

    get width() {
        return this.canvas.width;
    }

    get height() {
        return this.canvas.height;
    }

    get element() {
        return this.canvas;
    }

}