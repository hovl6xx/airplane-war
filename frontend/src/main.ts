import { Application } from 'pixi.js';
import { CANVAS_WIDTH, CANVAS_HEIGHT } from './config';
import { Game } from './Game';

async function main(): Promise<void> {
  try {
    const app = new Application();
    await app.init({
      width: CANVAS_WIDTH,
      height: CANVAS_HEIGHT,
      backgroundColor: 0x000000,
      antialias: true,
      resolution: window.devicePixelRatio || 1,
      autoDensity: true,
    });

    document.body.appendChild(app.canvas);
    new Game(app);
  } catch (err) {
    const msg = document.createElement('div');
    msg.style.cssText = 'color:red;font-size:20px;padding:40px;text-align:center;font-family:Arial';
    msg.textContent = `Init error: ${String(err)}`;
    document.body.appendChild(msg);
    console.error(err);
  }
}

void main();
