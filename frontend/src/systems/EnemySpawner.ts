import { Enemy } from '../entities/Enemy';
import { CANVAS_WIDTH, ENEMY_SPAWN_INTERVAL } from '../config';

export class EnemySpawner {
  private lastSpawn = 0;
  private interval: number;

  enemies: Enemy[] = [];

  constructor() {
    this.interval = ENEMY_SPAWN_INTERVAL;
  }

  update(now: number, score: number): void {
    // speed up spawn as score increases
    const dynamicInterval = Math.max(400, this.interval - score * 2);

    if (now - this.lastSpawn >= dynamicInterval) {
      this.lastSpawn = now;
      const x = 30 + Math.random() * (CANVAS_WIDTH - 60);
      const enemy = new Enemy(x, -30);
      this.enemies.push(enemy);
    }
  }

  reset(): void {
    this.enemies = [];
    this.lastSpawn = 0;
  }
}
