import { SignalManager } from "./SignalManager.js ";
import * as levelScripts from "../levels/levelScripts.js"

export class LevelManager {

    /**
     * 
     * @param {SignalManager} signalManager 
     */
    constructor(signalManager) {

        this.signalManager = signalManager;

        this.signalManager.on('level_up', this.onLevelUp.bind(this));

    }
    async onLevelUp(levelId) {
        const { level, script } = await this.loadData(levelId);
        const data = {
            'level': level,
            'script': script
        };
        this.signalManager.emit('new_level', data);
        console.log(`Cargando nivel ${levelId}`);
    }

    async loadData(levelId) {
        try {
            const response = await fetch(`/src/levels/level${levelId}.json`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const level = await response.json();

            const script = levelScripts[`setupLevel${levelId}`];

            return {level,script};
        } catch (error) {
            console.error("Error loading level data:", error);
            return null;
        }
    }


}