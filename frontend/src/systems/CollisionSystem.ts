import type { Bullet } from '../entities/Bullet';
import type { Enemy } from '../entities/Enemy';
import type { Player } from '../entities/Player';
import { BULLET_WIDTH, BULLET_HEIGHT, ENEMY_WIDTH, ENEMY_HEIGHT, PLAYER_WIDTH, PLAYER_HEIGHT } from '../config';

export interface CollisionPair {
  bullet: Bullet;
  entity: Enemy | Player;
}

function aabbCollision(
  ax: number, ay: number, aw: number, ah: number,
  bx: number, by: number, bw: number, bh: number,
): boolean {
  return (
    ax - aw / 2 < bx + bw / 2 &&
    ax + aw / 2 > bx - bw / 2 &&
    ay - ah / 2 < by + bh / 2 &&
    ay + ah / 2 > by - bh / 2
  );
}

export function detectBulletEnemyCollisions(bullets: Bullet[], enemies: Enemy[]): CollisionPair[] {
  const pairs: CollisionPair[] = [];
  for (const bullet of bullets) {
    if (bullet.direction !== -1) continue; // only player bullets
    for (const enemy of enemies) {
      if (aabbCollision(
        bullet.x, bullet.y, BULLET_WIDTH, BULLET_HEIGHT,
        enemy.x, enemy.y, ENEMY_WIDTH, ENEMY_HEIGHT,
      )) {
        pairs.push({ bullet, entity: enemy });
      }
    }
  }
  return pairs;
}

export function detectEnemyPlayerCollisions(enemies: Enemy[], player: Player): boolean {
  if (!player.alive) return false;
  for (const enemy of enemies) {
    if (aabbCollision(
      enemy.x, enemy.y, ENEMY_WIDTH, ENEMY_HEIGHT,
      player.x, player.y, PLAYER_WIDTH, PLAYER_HEIGHT,
    )) {
      return true;
    }
  }
  return false;
}
