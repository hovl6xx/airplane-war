import { Container, Graphics, Text } from 'pixi.js';
import { CANVAS_WIDTH, CANVAS_HEIGHT, PLAYER_INITIAL_LIVES } from '../config';
import type { Scene, SceneManager } from './SceneManager';
import type { Application } from 'pixi.js';
import type { InputManager } from '../systems/InputManager';
import { Player } from '../entities/Player';
import { EnemySpawner } from '../systems/EnemySpawner';
import {
  detectBulletEnemyCollisions,
  detectEnemyPlayerCollisions,
} from '../systems/CollisionSystem';
import { GameOverScene } from './GameOverScene';

export class GameScene implements Scene {
  container = new Container();
  private sm: SceneManager;
  private input: InputManager;
  private player!: Player;
  private spawner!: EnemySpawner;
  private score = 0;
  private lives = PLAYER_INITIAL_LIVES;
  private scoreText!: Text;
  private livesText!: Text;
  private invincibleUntil = 0;
  private gameOver = false;

  constructor(sm: SceneManager, input: InputManager) {
    this.sm = sm;
    this.input = input;
  }

  enter(_app: Application): void {
    const bg = new Graphics();
    bg.rect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    bg.fill({ color: 0x000000 });
    // starfield with varying brightness
    for (let i = 0; i < 100; i++) {
      const sx = Math.random() * CANVAS_WIDTH;
      const sy = Math.random() * CANVAS_HEIGHT;
      const sr = Math.random() * 1.8 + 0.3;
      const alpha = 0.2 + Math.random() * 0.8;
      bg.circle(sx, sy, sr);
      bg.fill({ color: 0xffffff, alpha });
    }
    this.container.addChild(bg);

    this.player = new Player(this.input);
    this.spawner = new EnemySpawner();

    this.container.addChild(this.player);

    this.scoreText = new Text({
      text: '0',
      style: { fontSize: 18, fill: '#ffcc00', fontFamily: 'Arial, sans-serif', fontWeight: 'bold' },
    });
    this.scoreText.x = 12;
    this.scoreText.y = 8;
    this.container.addChild(this.scoreText);

    this.livesText = new Text({
      text: `♥ x${this.lives}`,
      style: { fontSize: 16, fill: '#ff3333', fontFamily: 'Arial, sans-serif' },
    });
    this.livesText.x = CANVAS_WIDTH - 80;
    this.livesText.y = 8;
    this.container.addChild(this.livesText);
  }

  exit(): void {
    this.input.reset();
    // remove all enemy/bullet display objects
    for (const enemy of this.spawner.enemies) {
      this.container.removeChild(enemy);
    }
    for (const bullet of this.player.bullets) {
      this.container.removeChild(bullet);
    }
  }

  update(now: number): void {
    if (this.gameOver) return;

    // --- player ---
    this.player.update(now);

    // auto shoot
    const bullet = this.player.tryShoot(now);
    if (bullet) {
      this.player.bullets.push(bullet);
      this.container.addChild(bullet);
    }

    // --- spawn enemies ---
    this.spawner.update(now, this.score);
    for (const enemy of this.spawner.enemies) {
      if (!enemy.parent) {
        this.container.addChild(enemy);
      }
    }

    // --- update bullets ---
    for (const b of this.player.bullets) {
      b.update();
    }

    // --- update enemies ---
    for (const e of this.spawner.enemies) {
      e.update();
    }

    // --- bullet-enemy collisions ---
    const hits = detectBulletEnemyCollisions(this.player.bullets, this.spawner.enemies);
    for (const { bullet: b, entity: e } of hits) {
      // remove bullet
      const bi = this.player.bullets.indexOf(b);
      if (bi !== -1) {
        this.player.bullets.splice(bi, 1);
        this.container.removeChild(b);
      }
      // remove enemy
      const ei = this.spawner.enemies.indexOf(e as import('../entities/Enemy').Enemy);
      if (ei !== -1) {
        this.spawner.enemies.splice(ei, 1);
        this.container.removeChild(e);
      }
      this.score += 10;
      this.scoreText.text = `${this.score}`;
    }

    // --- enemy-player collisions ---
    if (now > this.invincibleUntil && detectEnemyPlayerCollisions(this.spawner.enemies, this.player)) {
      this.lives--;
      this.livesText.text = `♥ x${this.lives}`;
      this.invincibleUntil = now + 2000; // 2s invincibility

      // remove all colliding enemies
      const collidedEnemies = [...this.spawner.enemies];
      for (const e of collidedEnemies) {
        const ei = this.spawner.enemies.indexOf(e);
        if (ei !== -1) {
          this.spawner.enemies.splice(ei, 1);
          this.container.removeChild(e);
        }
      }

      // respawn player at center
      this.player.reset();

      if (this.lives <= 0) {
        this.gameOver = true;
        setTimeout(() => {
          const gameOverScene = new GameOverScene(this.sm, this.input, this.score);
          this.sm.switchTo(gameOverScene);
        }, 800);
      }
    }

    // --- remove out-of-bounds bullets ---
    for (let i = this.player.bullets.length - 1; i >= 0; i--) {
      if (this.player.bullets[i].isOutOfBounds()) {
        const b = this.player.bullets[i];
        this.container.removeChild(b);
        this.player.bullets.splice(i, 1);
      }
    }

    // --- remove out-of-bounds enemies ---
    for (let i = this.spawner.enemies.length - 1; i >= 0; i--) {
      if (this.spawner.enemies[i].isOutOfBounds()) {
        const e = this.spawner.enemies[i];
        this.container.removeChild(e);
        this.spawner.enemies.splice(i, 1);
      }
    }

    // invincibility blink
    if (now < this.invincibleUntil) {
      this.player.alpha = Math.sin(now * 0.02) > 0 ? 1 : 0.3;
    } else {
      this.player.alpha = 1;
    }
  }
}
