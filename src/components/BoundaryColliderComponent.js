export class BoundaryColliderComponent extends Node {
  constructor(canvas) {
    super("BoundaryCollider");
    this.bounds = canvas.getBounds();
  }

  getEdges() {
    return this.bounds;
  }
}
