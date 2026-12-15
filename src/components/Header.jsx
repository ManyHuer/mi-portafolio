import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

const SECTIONS = ['inicio', 'proyectos', 'experiencia', 'herramientas', 'sobre-mi', 'contacto'];

const NAV_ITEMS = [
  ['inicio', '01', 'NAV.HOME'],
  ['proyectos', '02', 'NAV.PROJECTS'],
  ['experiencia', '03', 'NAV.EXPERIENCE'],
  ['herramientas', '04', 'NAV.TOOLS'],
  ['sobre-mi', '05', 'NAV.ABOUT'],
  ['contacto', '06', 'NAV.CONTACT'],
];

export default function Header() {
  const { t, i18n } = useTranslation();
  const [active, setActive] = useState('inicio');
  const [open, setOpen] = useState(false);
  const railRef = useRef(null);
  const menuBtnRef = useRef(null);
  const isSpanish = i18n.language.startsWith('es');

  useEffect(() => {
    document.body.classList.toggle('nav-open', open);
    const main = document.getElementById('contenido');
    if (main) main.inert = open;

    return () => {
      document.body.classList.remove('nav-open');
      if (main) main.inert = false;
    };
  }, [open]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    );

    SECTIONS.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const firstLink = railRef.current?.querySelector('a, button');
    firstLink?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const onChange = () => {
      if (media.matches) setOpen(false);
    };

    media.addEventListener?.('change', onChange);
    return () => media.removeEventListener?.('change', onChange);
  }, []);

  const switchLanguage = (language) => {
    if (i18n.language === language) return;
    i18n.changeLanguage(language);
    localStorage.setItem('mg-lang', language);
  };

  const closeMenu = () => {
    if (open) {
      setOpen(false);
      requestAnimationFrame(() => menuBtnRef.current?.focus());
    } else {
      setOpen(false);
    }
  };

  return (
    <>
      <aside ref={railRef} className="rail" id="rail" aria-label={t('RAIL.LABEL')}>
        <a className="brand" href="#inicio" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            MG
          </span>
          <span className="brand-text">
            <span className="brand-name">Manuel García</span>
            <span className="brand-role">{t('RAIL.ROLE')}</span>
          </span>
        </a>

        <nav className="rail-nav" aria-label={t('RAIL.NAV_LABEL')}>
          <ol>
            {NAV_ITEMS.map(([id, number, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  data-nav={id}
                  aria-current={active === id ? 'location' : undefined}
                  onClick={closeMenu}
                >
                  <span className="nav-num">{number}</span>
                  <span>{t(label)}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <p className="rail-status">
          <span className="dot" aria-hidden="true" />
          <span>{t('STATUS.OPEN')}</span>
        </p>

        <div className="rail-block">
          <span className="rail-label">{t('RAIL.CONTACT')}</span>
          <div className="rail-links">
            <a href="mailto:manuel.garcia.huer@gmail.com" aria-label={t('ARIA.EMAIL')}>
              manuel.garcia.huer@gmail.com
            </a>
            <a
              href="https://wa.me/523319708970"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('ARIA.WHATSAPP')}
            >
              WhatsApp
            </a>
            <a
              href="https://github.com/ManyHuer"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('ARIA.GITHUB')}
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/manuel-antonio-garc%C3%ADa-huerta-a16bb5244/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('ARIA.LINKEDIN')}
            >
              LinkedIn
            </a>
            <a className="is-cv" href="cv.html">
              <span>{t('CTA.CV')}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="rail-foot">
          <div className="lang" role="group" aria-label={t('ARIA.LANG')}>
            <button
              type="button"
              className="lang-btn"
              lang="es"
              aria-pressed={isSpanish}
              aria-label="Español"
              onClick={() => switchLanguage('es')}
            >
              ES
            </button>
            <button
              type="button"
              className="lang-btn"
              lang="en"
              aria-pressed={!isSpanish}
              aria-label="English"
              onClick={() => switchLanguage('en')}
            >
              EN
            </button>
          </div>
          <span className="rail-base">GDL · MX</span>
        </div>
      </aside>

      <header className="mbar">
        <a className="mbar-brand" href="#inicio" onClick={closeMenu}>
          Manuel García
        </a>
        <div className="mbar-actions">
          <div className="lang" role="group" aria-label={t('ARIA.LANG')}>
            <button
              type="button"
              className="lang-btn"
              lang="es"
              aria-pressed={isSpanish}
              aria-label="Español"
              onClick={() => switchLanguage('es')}
            >
              ES
            </button>
            <button
              type="button"
              className="lang-btn"
              lang="en"
              aria-pressed={!isSpanish}
              aria-label="English"
              onClick={() => switchLanguage('en')}
            >
              EN
            </button>
          </div>
          <button
            ref={menuBtnRef}
            className="menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="rail"
            onClick={() => setOpen((value) => !value)}
          >
            <span>{open ? t('NAV.CLOSE') : t('NAV.MENU')}</span>
          </button>
        </div>
      </header>

      <div
        className={`scrim${open ? ' is-open' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />
    </>
  );
}
