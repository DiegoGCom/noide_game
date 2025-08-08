
import { GameObject } from "../core/GameObject.js";
import { CollisionComponent } from "../components/CollisionComponent.js";

export class Wall extends GameObject {
  constructor(x, y, width, height, collisionManager, name = "Wall") {
    super(x, y, name);
    this.width = width;
    this.height = height;
    this.color = "white";

    this.addChild(
      new CollisionComponent(this, collisionManager, this.width, this.height)
    );
  }

  render(ctx) {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
    super.render(ctx);
  }

  resize(bounds){
    
  }

}
