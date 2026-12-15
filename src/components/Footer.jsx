import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="foot-outer">
      <div className="wrap foot">
        <p>{t('FOOTER.MADE')}</p>
        <a href="#inicio">{t('FOOTER.TOP')}</a>
      </div>
    </footer>
  );
}
