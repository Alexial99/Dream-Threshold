import { useTranslation } from 'react-i18next';
import { useGameStore } from '@/store/gameStore';
import { PhaserGame } from '@/game/phaser/bridge/PhaserGame';
import styles from './GameScreen.module.css';

export function GameScreen() {
  const { t } = useTranslation();
  const isLoading = useGameStore((s) => s.isLoading);
  const loadProgress = useGameStore((s) => s.loadProgress);
  const returnToMenu = useGameStore((s) => s.returnToMenu);

  return (
    <div className={styles.wrapper}>
      <PhaserGame />

      {isLoading && (
        <div className={styles.overlay}>
          <p className={styles.loadingText}>{t('game.loading')}</p>
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${Math.round(loadProgress * 100)}%` }}
            />
          </div>
        </div>
      )}

      <div className={styles.hud}>
        <button type="button" className={styles.menuBtn} onClick={returnToMenu}>
          {t('game.pressEsc')}
        </button>
        {!isLoading && <p className={styles.hint}>{t('game.placeholderHint')}</p>}
      </div>
    </div>
  );
}
