// src/core/WorldBounds.js
export const WorldBounds = {
  left: 0,
  top: 0,
  right: 0,
  bottom: 0,
  update(canvas) {
    this.left = 0;
    this.top = 0;
    this.right = canvas.width;
    this.bottom = canvas.height;
  }
};
