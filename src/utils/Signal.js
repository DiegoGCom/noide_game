export class Signal {
  constructor() {
    this.listeners = new Set();
  }

  connect(listener) {
    this.listeners.add(listener);
  }

  disconnect(listener) {
    this.listeners.delete(listener);
  }

  emit(data) {
    for (const listener of this.listeners) {
      listener(data);
    }
  }
}
