import { Application } from 'pixi.js';
import { CANVAS_WIDTH, CANVAS_HEIGHT } from './config';
import { SceneManager } from './scenes/SceneManager';
import { StartScene } from './scenes/StartScene';
import { InputManager } from './systems/InputManager';

export class Game {
  private app: Application;
  private sm: SceneManager;
  private input: InputManager;

  constructor(app: Application) {
    this.app = app;
    this.input = new InputManager();
    this.sm = new SceneManager(app);

    const startScene = new StartScene(this.sm, this.input);
    this.sm.switchTo(startScene);

    this.app.ticker.add(() => {
      this.sm.update(performance.now());
    });
  }
}
