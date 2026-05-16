import { Container, Graphics, Text } from 'pixi.js';
import { CANVAS_WIDTH, CANVAS_HEIGHT } from '../config';
import type { Scene, SceneManager } from './SceneManager';
import type { Application } from 'pixi.js';
import { submitScore } from '../api/client';
import { GameScene } from './GameScene';
import { InputManager } from '../systems/InputManager';

export class GameOverScene implements Scene {
  container = new Container();
  private sm: SceneManager;
  private input: InputManager;
  private score: number;
  private submitted = false;
  private statusText!: Text;

  constructor(sm: SceneManager, input: InputManager, score: number) {
    this.sm = sm;
    this.input = input;
    this.score = score;
  }

  enter(_app: Application): void {
    const bg = new Graphics();
    bg.rect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    bg.fill({ color: 0x000000 });
    // starfield
    for (let i = 0; i < 60; i++) {
      const sx = Math.random() * CANVAS_WIDTH;
      const sy = Math.random() * CANVAS_HEIGHT;
      const sr = Math.random() * 1.2 + 0.3;
      bg.circle(sx, sy, sr);
      bg.fill({ color: 0xffffff, alpha: 0.3 + Math.random() * 0.4 });
    }
    this.container.addChild(bg);

    const title = new Text({
      text: 'GAME OVER',
      style: {
        fontSize: 38,
        fill: '#ff6622',
        fontFamily: 'Arial, sans-serif',
        fontWeight: 'bold',
        dropShadow: { color: '#661100', blur: 6, distance: 3 },
      },
    });
    title.anchor.set(0.5);
    title.x = CANVAS_WIDTH / 2;
    title.y = CANVAS_HEIGHT / 3 - 30;
    this.container.addChild(title);

    const subtitle = new Text({
      text: '游 戏 结 束',
      style: {
        fontSize: 18,
        fill: '#ff9966',
        fontFamily: 'Arial, sans-serif',
      },
    });
    subtitle.anchor.set(0.5);
    subtitle.x = CANVAS_WIDTH / 2;
    subtitle.y = CANVAS_HEIGHT / 3 + 10;
    this.container.addChild(subtitle);

    const scoreText = new Text({
      text: `SCORE: ${this.score}`,
      style: {
        fontSize: 28,
        fill: '#ffcc00',
        fontFamily: 'Arial, sans-serif',
        fontWeight: 'bold',
        dropShadow: { color: '#664400', blur: 4, distance: 2 },
      },
    });
    scoreText.anchor.set(0.5);
    scoreText.x = CANVAS_WIDTH / 2;
    scoreText.y = CANVAS_HEIGHT / 2 + 10;
    this.container.addChild(scoreText);

    const hint = new Text({
      text: '🕹  SPACE  重新开始',
      style: {
        fontSize: 15,
        fill: '#999',
        fontFamily: 'Arial, sans-serif',
      },
    });
    hint.anchor.set(0.5);
    hint.x = CANVAS_WIDTH / 2;
    hint.y = CANVAS_HEIGHT / 2 + 60;
    this.container.addChild(hint);

    this.statusText = new Text({
      text: '正在提交分数...',
      style: { fontSize: 11, fill: '#555', fontFamily: 'Arial, sans-serif' },
    });
    this.statusText.anchor.set(0.5);
    this.statusText.x = CANVAS_WIDTH / 2;
    this.statusText.y = CANVAS_HEIGHT - 40;
    this.container.addChild(this.statusText);

    void this.submitScoreInternal();
  }

  private async submitScoreInternal(): Promise<void> {
    const ok = await submitScore(this.score);
    this.submitted = true;
    this.statusText.text = ok ? '分数已提交' : '分数提交失败';
    this.statusText.style.fill = ok ? '#66aa44' : '#aa4444';
  }

  exit(): void {
    this.input.reset();
  }

  update(_now: number): void {
    if (this.input.wasJustPressed('Space')) {
      const gameScene = new GameScene(this.sm, this.input);
      this.sm.switchTo(gameScene);
    }
  }
}
