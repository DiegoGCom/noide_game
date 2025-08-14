import { SignalManager } from "../utils/SignalManager.js";
import { GameOverScene } from "./GameOverScene.js";
import { MenuScene     } from "./MenuScene.js"
import { NoideGame     } from "./NoideGame.js"

/**
 * 
 * @param {SignalManager} signalManager
 * @returns {Map<string, ()=> Scene>} 
 */
export function createSceneMap(canvas, signalManager, collisionManager){
    return new Map([
        ["menu",    ()=> new MenuScene(signalManager)],
        ["noide",   ()=> new NoideGame(canvas,'root', signalManager, collisionManager)],
        ["gameover",()=> new GameOverScene(signalManager)]
    ]);


}