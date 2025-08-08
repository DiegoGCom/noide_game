import { SignalManager } from "./SignalManager.js";

export class UIManager{

    /**
     * 
     * @param {SignalManager} signalManager 
     */
    constructor(signalManager){

        this.levelLabel= document.getElementById('levelLabel');
        this.scoreLabel= document.getElementById('scoreLabel');
        this.score = parseInt(this.scoreLabel.textContent);

        signalManager.on('BrickCollision',this.onBrickCollision.bind(this));
        
    }

    onBrickCollision(points){
        this.score = parseInt(this.scoreLabel.textContent,);
        this.score += points;
        this.scoreLabel.textContent=this.score;
    }

}