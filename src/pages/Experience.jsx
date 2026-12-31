import { useTranslation } from 'react-i18next';
import RevealWords from '../components/RevealWords';

export default function Experience() {
  const { t } = useTranslation();
  const jobs = t('EXPERIENCE.JOBS', { returnObjects: true });

  if (!Array.isArray(jobs)) return null;

  return (
    <section id="experiencia" className="sec" aria-labelledby="experiencia-title">
      <div className="wrap">
        <header className="sec-head">
          <RevealWords id="experiencia-title" text={t('NAV.EXPERIENCE')} />
          <p className="sec-lead">{t('EXPERIENCE.LEAD')}</p>
        </header>

        <ol className="timeline">
          {jobs.map((job) => (
            <li className="job reveal" key={`${job.COMPANY}-${job.DATE}`}>
              <div className="job-when">
                <span className="job-period">{job.DATE}</span>
                <span className="job-place">{job.PLACE}</span>
              </div>
              <div className="job-body">
                <h3 className="job-role">{job.ROLE}</h3>
                <p className="job-co">{job.COMPANY}</p>
                <ul className="job-list">
                  {job.BULLETS.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
