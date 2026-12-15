import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import SystemDiagram from '../components/SystemDiagram';

export default function Home() {
  const { t } = useTranslation();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section
      id="inicio"
      className={`hero wrap${ready ? ' is-ready' : ''}`}
      aria-labelledby="hero-title"
    >
      <div className="hero-copy">
        <p className="hero-id">
          <span className="mono">Manuel García</span>
          <span className="sep" aria-hidden="true" />
          <span className="mono">{t('HERO.BASE')}</span>
        </p>

        <h1 className="hero-title" id="hero-title">
          <span className="mask">
            <span className="mask__in">
              <span className="h1-line">{t('HERO.LINE1')}</span>
            </span>
          </span>
          <span className="mask mask--2">
            <span className="mask__in">
              <span className="h1-line">{t('HERO.LINE2')}</span>
            </span>
          </span>
          <span className="mask mask--3">
            <span className="mask__in">
              <span className="h1-line">{t('HERO.LINE3')}</span>
            </span>
          </span>
          <span className="h1-sub">{t('HERO.SUB')}</span>
        </h1>

        <p className="hero-intro">{t('HERO.INTRO')}</p>

        <p className="status">
          <span className="dot" aria-hidden="true" />
          <span>{t('STATUS.OPEN')}</span>
        </p>

        <div className="hero-actions">
          <a className="btn btn--primary" href="#proyectos">
            {t('CTA.PROJECTS')}
          </a>
          <a className="btn btn--ghost" href="cv.html">
            {t('CTA.CV')}
          </a>
        </div>
      </div>

      <figure className="panel hero-diagram">
        <figcaption className="panel-head">
          <span>{t('HERO.DIAGRAM_CAPTION')}</span>
        </figcaption>
        <div className="panel-body">
          <SystemDiagram />
        </div>
      </figure>
    </section>
  );
}
