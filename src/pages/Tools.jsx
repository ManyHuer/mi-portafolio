import { useTranslation } from 'react-i18next';
import RevealWords from '../components/RevealWords';

export default function Tools() {
  const { t } = useTranslation();
  const skills = t('TOOLS.SKILLS', { returnObjects: true });

  if (!Array.isArray(skills)) return null;

  return (
    <section id="herramientas" className="sec" aria-labelledby="herramientas-title">
      <div className="wrap">
        <header className="sec-head">
          <RevealWords id="herramientas-title" text={t('NAV.TOOLS')} />
          <p className="sec-lead">{t('TOOLS.LEAD')}</p>
        </header>

        <div className="matrix reveal">
          {skills.map((skill) => (
            <div className="m-row" key={skill.AREA}>
              <h3 className="m-key">{skill.AREA}</h3>
              <ul className="chips">
                {skill.ITEMS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
