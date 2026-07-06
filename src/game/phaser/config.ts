import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene';
import { PreloadScene } from './scenes/PreloadScene';
import { PlaceholderScene } from './scenes/PlaceholderScene';

export function createPhaserConfig(parent: HTMLElement): Phaser.Types.Core.GameConfig {
  const width = parent.clientWidth || window.innerWidth;
  const height = parent.clientHeight || window.innerHeight;

  return {
    type: Phaser.AUTO,
    parent,
    width,
    height,
    backgroundColor: '#0d0d14',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { x: 0, y: 0 },
        debug: false,
      },
    },
    scene: [BootScene, PreloadScene, PlaceholderScene],
    audio: {
      disableWebAudio: false,
    },
    render: {
      pixelArt: true,
      antialias: false,
    },
  };
}
