export class InputManager {
  constructor(signalManager) {
    this.signalManager = signalManager;

    window.addEventListener('keydown', e => {
      this.signalManager.emit('keyDown', e.key);
    });

    window.addEventListener('keyup', e => {
      this.signalManager.emit('keyUp', e.key);
    });
  }
}
