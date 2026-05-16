import { Container, Graphics, Text } from 'pixi.js';
import { CANVAS_WIDTH, CANVAS_HEIGHT } from '../config';
import type { Scene } from './SceneManager';
import type { SceneManager } from './SceneManager';
import type { Application } from 'pixi.js';
import { healthCheck } from '../api/client';
import { GameScene } from './GameScene';
import { InputManager } from '../systems/InputManager';

export class StartScene implements Scene {
  container = new Container();
  private sm!: SceneManager;
  private input!: InputManager;
  private statusText!: Text;

  constructor(sm: SceneManager, input: InputManager) {
    this.sm = sm;
    this.input = input;
  }

  enter(app: Application): void {
    const bg = new Graphics();
    bg.rect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    bg.fill({ color: 0x000000 });
    // starfield
    for (let i = 0; i < 80; i++) {
      const sx = Math.random() * CANVAS_WIDTH;
      const sy = Math.random() * CANVAS_HEIGHT;
      const sr = Math.random() * 1.5 + 0.3;
      const brightness = 0.4 + Math.random() * 0.6;
      bg.circle(sx, sy, sr);
      bg.fill({ color: 0xffffff, alpha: brightness });
    }
    this.container.addChild(bg);

    const title = new Text({
      text: '飞 机 大 战',
      style: {
        fontSize: 40,
        fill: '#ffaa00',
        fontFamily: 'Arial, sans-serif',
        fontWeight: 'bold',
        dropShadow: { color: '#663300', blur: 6, distance: 3 },
      },
    });
    title.anchor.set(0.5);
    title.x = CANVAS_WIDTH / 2;
    title.y = CANVAS_HEIGHT / 3 - 20;
    this.container.addChild(title);

    const subtitle = new Text({
      text: 'AIRPLANE WAR',
      style: {
        fontSize: 14,
        fill: '#ffcc66',
        fontFamily: 'Arial, sans-serif',
        letterSpacing: 6,
      },
    });
    subtitle.anchor.set(0.5);
    subtitle.x = CANVAS_WIDTH / 2;
    subtitle.y = CANVAS_HEIGHT / 3 + 20;
    this.container.addChild(subtitle);

    const hint = new Text({
      text: '🕹  SPACE 开始游戏\n\n↑↓←→  移动飞机',
      style: {
        fontSize: 15,
        fill: '#aaa',
        fontFamily: 'Arial, sans-serif',
        align: 'center',
        lineHeight: 26,
      },
    });
    hint.anchor.set(0.5);
    hint.x = CANVAS_WIDTH / 2;
    hint.y = CANVAS_HEIGHT / 2 + 50;
    this.container.addChild(hint);

    this.statusText = new Text({
      text: '正在检查服务器...',
      style: { fontSize: 11, fill: '#555', fontFamily: 'Arial, sans-serif' },
    });
    this.statusText.anchor.set(0.5);
    this.statusText.x = CANVAS_WIDTH / 2;
    this.statusText.y = CANVAS_HEIGHT - 40;
    this.container.addChild(this.statusText);

    void healthCheck().then((ok) => {
      this.statusText.text = ok ? '● 服务器在线' : '○ 离线模式';
      this.statusText.style.fill = ok ? '#66aa44' : '#aa4444';
    });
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
