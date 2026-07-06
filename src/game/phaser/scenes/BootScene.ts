import Phaser from 'phaser';

// BootScene — первая сцена: минимальная инициализация, сразу переход к загрузке
export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  create(): void {
    this.scene.start('PreloadScene');
  }
}
