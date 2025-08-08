import { Signal } from "./Signal.js";

export class SignalManager {
  constructor() {
    this.signals = new Map();
  }

  register(name) {
    if (!this.signals.has(name)) {
      this.signals.set(name, new Signal());
    }
    return this.signals.get(name);
  }

  emit(name, data) {
    const signal = this.signals.get(name);
    if (signal) {
      signal.emit(data);
    }
  }

  on(name, callback) {
    this.register(name).connect(callback);
  }

  off(name, callback) {
    this.signals.get(name)?.disconnect(callback);
  }
}
