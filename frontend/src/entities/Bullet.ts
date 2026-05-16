import { Graphics } from 'pixi.js';
import { BULLET_SPEED, BULLET_WIDTH, BULLET_HEIGHT, CANVAS_HEIGHT } from '../config';

export class Bullet extends Graphics {
  /** -1 = up (player), +1 = down (enemy) */
  direction: number;
  speed = BULLET_SPEED;

  constructor(x: number, y: number, direction: number) {
    super();
    this.direction = direction;
    this.x = x;
    this.y = y;

    const color = direction === -1 ? 0xffee44 : 0xff6633;
    this.rect(-BULLET_WIDTH / 2, -BULLET_HEIGHT / 2, BULLET_WIDTH, BULLET_HEIGHT);
    this.fill({ color });
    // glow around bullet (player)
    if (direction === -1) {
      this.rect(-BULLET_WIDTH, -BULLET_HEIGHT / 2 - 2, BULLET_WIDTH * 2, BULLET_HEIGHT + 4);
      this.fill({ color: 0xffee44, alpha: 0.3 });
    }
  }

  update(): void {
    this.y += this.direction * this.speed;
  }

  isOutOfBounds(): boolean {
    return this.y < -BULLET_HEIGHT || this.y > CANVAS_HEIGHT + BULLET_HEIGHT;
  }
}
