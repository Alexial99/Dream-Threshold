import Phaser from 'phaser';
import i18n from '@/i18n';
import { reactBridge } from '../bridge/ReactBridge';
import { useGameStore } from '@/store/gameStore';

// PlaceholderScene — тестовая сцена Sprint 1 (заменится на BedroomScene в Sprint 4)
export class PlaceholderScene extends Phaser.Scene {
  constructor() {
    super({ key: 'PlaceholderScene' });
  }

  create(): void {
    const { width, height } = this.scale;

    useGameStore.getState().setScene('PlaceholderScene');
    reactBridge.emit('scene-changed', { sceneKey: 'PlaceholderScene' });

    this.add.rectangle(width / 2, height / 2, width, height, 0x12121c);

    const door = this.add.rectangle(width / 2, height * 0.55, 80, 140, 0x2a2a3e);
    door.setStrokeStyle(2, 0xe8e8f0);

    const glow = this.add.rectangle(width / 2, height * 0.55, 60, 120, 0xf5d76e, 0.15);

    this.tweens.add({
      targets: glow,
      alpha: { from: 0.1, to: 0.35 },
      duration: 2000,
      yoyo: true,
      repeat: -1,
    });
    
    const title = this.add.text(width / 2, height * 0.25, i18n.t('chapters.ch01.title'), {
      fontFamily: 'Georgia, serif',
      fontSize: '22px',
      color: '#e8e8f0',
      align: 'center',
      wordWrap: { width: width * 0.85 },
    });
    title.setOrigin(0.5);

    const comingSoon = this.add.text(width / 2, title.y + title.height / 2 + 20, i18n.t('game.comingSoon'), {
      fontFamily: 'Georgia, serif',
      fontSize: '16px',
      color: '#8888a0',
    });
    comingSoon.setOrigin(0.5, 0);

    this.input.keyboard?.on('keydown-ESC', () => {
      useGameStore.getState().returnToMenu();
    });
  }
}
