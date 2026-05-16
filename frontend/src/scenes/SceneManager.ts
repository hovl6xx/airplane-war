import { Container, type Application } from 'pixi.js';

export interface Scene {
  container: Container;
  enter(app: Application): void;
  exit(): void;
  update(now: number): void;
}

export class SceneManager {
  private app: Application;
  private currentScene: Scene | null = null;

  constructor(app: Application) {
    this.app = app;
  }

  switchTo(scene: Scene): void {
    if (this.currentScene) {
      this.currentScene.exit();
      this.app.stage.removeChild(this.currentScene.container);
    }
    this.currentScene = scene;
    this.app.stage.addChild(scene.container);
    scene.enter(this.app);
  }

  getCurrent(): Scene | null {
    return this.currentScene;
  }

  update(now: number): void {
    this.currentScene?.update(now);
  }
}
