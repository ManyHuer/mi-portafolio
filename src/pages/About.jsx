import { useTranslation } from 'react-i18next';
import RevealWords from '../components/RevealWords';

export default function About() {
  const { t } = useTranslation();

  return (
    <section id="sobre-mi" className="sec" aria-labelledby="sobre-title">
      <div className="wrap">
        <header className="sec-head">
          <RevealWords id="sobre-title" text={t('NAV.ABOUT')} />
        </header>

        <div className="about reveal">
          <p className="about-lead">{t('ABOUT.P1')}</p>
          <div className="about-cols">
            <p>{t('ABOUT.P2')}</p>
            <p>{t('ABOUT.P3')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
