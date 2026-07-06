import Phaser from 'phaser';
import { reactBridge } from '../bridge/ReactBridge';
import { useGameStore } from '@/store/gameStore';

// PreloadScene — загрузка ассетов главы + прогресс-бар (Phaser + React через bridge)
export class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: 'PreloadScene' });
  }

  preload(): void {
    const { width, height } = this.scale;

    const barWidth = Math.min(320, width * 0.6);
    const barHeight = 12;
    const x = (width - barWidth) / 2;
    const y = height / 2;

    this.add.rectangle(x + barWidth / 2, y, barWidth, barHeight, 0x2d2d44);
    const fill = this.add.rectangle(x + 2, y, 0, barHeight - 4, 0xf5d76e).setOrigin(0, 0.5);

    this.load.on('progress', (value: number) => {
      fill.width = Math.max(0, (barWidth - 4) * value);
      reactBridge.emit('preload-progress', { progress: value });
      useGameStore.getState().setLoadProgress(value);
    });

    this.load.on('complete', () => {
      reactBridge.emit('preload-progress', { progress: 1 });
      useGameStore.getState().setLoadProgress(1);
    });

    // Placeholder assets for Sprint 1 — позже заменим на спрайты главы I
    this.load.image('pixel', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==');
  }

  create(): void {
    useGameStore.getState().setLoading(false);
    reactBridge.emit('game-ready', undefined);
    this.scene.start('PlaceholderScene');
  }
}
