import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import RevealWords from '../components/RevealWords';

const EMAIL = 'manuel.garcia.huer@gmail.com';

export default function Contact() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const field = document.createElement('textarea');
      field.value = EMAIL;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.top = '-1000px';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      document.execCommand('copy');
      document.body.removeChild(field);
    }

    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contacto" className="sec" aria-labelledby="contacto-title">
      <div className="wrap">
        <RevealWords
          id="contacto-title"
          className="contact-title"
          text={t('CONTACT.TITLE')}
        />
        <p className="contact-body reveal">{t('CONTACT.BODY')}</p>

        <ul className="contact-list reveal">
          <li className="contact-row">
            <span className="contact-key">{t('CONTACT.EMAIL')}</span>
            <a className="contact-val" href={`mailto:${EMAIL}`} aria-label={t('ARIA.EMAIL')}>
              {EMAIL}
            </a>
            <button
              className={`copy${copied ? ' is-done' : ''}`}
              type="button"
              onClick={copyEmail}
              aria-label={t('ARIA.COPY')}
            >
              {copied ? t('CONTACT.COPIED') : t('CONTACT.COPY')}
            </button>
          </li>
          <li className="contact-row">
            <span className="contact-key">{t('CONTACT.WHATSAPP')}</span>
            <a
              className="contact-val"
              href="https://wa.me/523319708970"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('ARIA.WHATSAPP')}
            >
              +52 33 1970 8970
            </a>
            <span aria-hidden="true" />
          </li>
          <li className="contact-row">
            <span className="contact-key">GitHub</span>
            <a
              className="contact-val"
              href="https://github.com/ManyHuer"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('ARIA.GITHUB')}
            >
              github.com/ManyHuer
            </a>
            <span aria-hidden="true" />
          </li>
          <li className="contact-row">
            <span className="contact-key">LinkedIn</span>
            <a
              className="contact-val"
              href="https://www.linkedin.com/in/manuel-antonio-garc%C3%ADa-huerta-a16bb5244/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('ARIA.LINKEDIN')}
            >
              in/manuel-antonio-garcía-huerta
            </a>
            <span aria-hidden="true" />
          </li>
        </ul>

        <p className="copy-live" role="status" aria-live="polite">
          {copied ? t('CONTACT.COPIED') : ''}
        </p>

        <div className="contact-cta reveal">
          <a className="btn btn--primary" href="cv.html">
            {t('CTA.CV')}
          </a>
        </div>
      </div>
    </section>
  );
}
