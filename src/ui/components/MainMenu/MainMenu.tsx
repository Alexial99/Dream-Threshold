import { useTranslation } from 'react-i18next';
import { useGameStore } from '@/store/gameStore';
import styles from './MainMenu.module.css';

export function MainMenu() {
  const { t, i18n } = useTranslation();
  const startNewGame = useGameStore((s) => s.startNewGame);

  const toggleLanguage = () => {
    const next = i18n.language === 'ru' ? 'en' : 'ru';
    void i18n.changeLanguage(next);
  };

  return (
    <div className={styles.menu}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>{t('app.subtitle')}</p>
        <h1 className={styles.title}>{t('app.title')}</h1>
        <div className={styles.actions}>
          <button type="button" className={styles.primary} onClick={startNewGame}>
            {t('menu.newGame')}
          </button>
          <button type="button" className={styles.secondary} disabled>
            {t('menu.continue')}
          </button>
          <button type="button" className={styles.ghost} onClick={toggleLanguage}>
            {t('menu.language')}: {i18n.language.toUpperCase()}
          </button>
        </div>
      </div>

      <footer className={styles.footer}>
        <span>Sprint 1 — Foundation</span>
      </footer>
    </div>
  );
}
