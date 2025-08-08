// core/Node.js
export class Node {
  constructor(name = 'Node', type = 'node') {
    this.name = name;
    this.parent = null;
    this.children = [];
    this.active = true;
    this.isDestroyed = false;
    this.type = type;
  }

  /**
   * 
   * @param {Node} child 
   */
  addChild(child) {
    child.parent = this;
    this.children.push(child);
  }
  /**
   * 
   * @param {Node} child 
   */
  removeChild(child) {
    this.children = this.children.filter(c => c !== child);
    child.parent = null;
  }

  update(dt) {
    if (!this.active) return;
    for (const child of this.children) {
      child.update(dt);
    }
  }

  render(ctx) {
    if (!this.active) return;
    for (const child of this.children) {
      child.render(ctx);
    }
  }
  getChildrenByName(name) {
    for (let child of this.children) {
      return child.name == name ? child : null;
    }
  }

  destroy() {
    this.isDestroyed = true;
    this.onDestroy();
    for (const child of this.children) {
      child.destroy?.();
    }
  }

  onDestroy() {
    //Sobreescribe en clases hijas
  }
  
  getRoot() {
    let node = this;
    while (node.parent) {
      node = node.parent;
      if (node.type === 'root') return node;
    }
    return null; // por si no encuentra ninguno con type=root
  }

}
