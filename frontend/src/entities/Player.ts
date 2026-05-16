import { Graphics } from 'pixi.js';
import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  PLAYER_SPEED,
  PLAYER_WIDTH,
  PLAYER_HEIGHT,
} from '../config';
import type { InputManager } from '../systems/InputManager';
import { Bullet } from './Bullet';

export class Player extends Graphics {
  private input: InputManager;
  private lastShot = 0;
  private _alive = true;

  bullets: Bullet[] = [];

  get alive(): boolean {
    return this._alive;
  }

  constructor(input: InputManager) {
    super();
    this.input = input;
    this.drawShip();
    this.x = CANVAS_WIDTH / 2;
    this.y = CANVAS_HEIGHT - 80;
  }

  private drawShip(): void {
    this.clear();
    // main body
    this.moveTo(0, -PLAYER_HEIGHT / 2);
    this.lineTo(-PLAYER_WIDTH / 3, 0);
    this.lineTo(-PLAYER_WIDTH / 2, PLAYER_HEIGHT / 2);
    this.lineTo(-PLAYER_WIDTH / 5, PLAYER_HEIGHT / 3);
    this.lineTo(0, PLAYER_HEIGHT / 2);
    this.lineTo(PLAYER_WIDTH / 5, PLAYER_HEIGHT / 3);
    this.lineTo(PLAYER_WIDTH / 2, PLAYER_HEIGHT / 2);
    this.lineTo(PLAYER_WIDTH / 3, 0);
    this.closePath();
    this.fill({ color: 0xc8d0e0 });
    this.stroke({ color: 0x4060a0, width: 1.5 });
    // cockpit
    this.circle(0, -PLAYER_HEIGHT / 6, 4);
    this.fill({ color: 0x40a0ff });
  }

  update(now: number): void {
    if (!this._alive) return;

    if (this.input.isPressed('ArrowLeft') && this.x > PLAYER_WIDTH / 2) {
      this.x -= PLAYER_SPEED;
    }
    if (this.input.isPressed('ArrowRight') && this.x < CANVAS_WIDTH - PLAYER_WIDTH / 2) {
      this.x += PLAYER_SPEED;
    }
    if (this.input.isPressed('ArrowUp') && this.y > PLAYER_HEIGHT / 2) {
      this.y -= PLAYER_SPEED;
    }
    if (this.input.isPressed('ArrowDown') && this.y < CANVAS_HEIGHT - PLAYER_HEIGHT / 2) {
      this.y += PLAYER_SPEED;
    }
  }

  tryShoot(now: number): Bullet | null {
    if (!this._alive) return null;
    if (now - this.lastShot < 250) return null;
    this.lastShot = now;
    return new Bullet(this.x, this.y - PLAYER_HEIGHT / 2, -1);
  }

  hit(): void {
    this._alive = false;
    this.visible = false;
  }

  reset(): void {
    this._alive = true;
    this.visible = true;
    this.x = CANVAS_WIDTH / 2;
    this.y = CANVAS_HEIGHT - 80;
    this.bullets = [];
  }
}
