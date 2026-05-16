import { Graphics } from 'pixi.js';
import { ENEMY_SPEED, ENEMY_WIDTH, ENEMY_HEIGHT, CANVAS_HEIGHT } from '../config';

export class Enemy extends Graphics {
  speed: number;

  constructor(x: number, y: number) {
    super();
    this.x = x;
    this.y = y;
    this.speed = ENEMY_SPEED + Math.random() * 2;

    // enemy body
    this.moveTo(0, -ENEMY_HEIGHT / 2);
    this.lineTo(ENEMY_WIDTH / 2, ENEMY_HEIGHT / 2);
    this.lineTo(-ENEMY_WIDTH / 2, ENEMY_HEIGHT / 2);
    this.closePath();
    this.fill({ color: 0x994422 });
    this.stroke({ color: 0xcc6633, width: 1.5 });
    // wing details
    this.moveTo(-ENEMY_WIDTH / 3, 2);
    this.lineTo(-ENEMY_WIDTH / 2 + 4, ENEMY_HEIGHT / 2 - 4);
    this.moveTo(ENEMY_WIDTH / 3, 2);
    this.lineTo(ENEMY_WIDTH / 2 - 4, ENEMY_HEIGHT / 2 - 4);
    this.stroke({ color: 0x773311, width: 1.5 });
  }

  update(): void {
    this.y += this.speed;
  }

  isOutOfBounds(): boolean {
    return this.y > CANVAS_HEIGHT + ENEMY_HEIGHT;
  }
}
