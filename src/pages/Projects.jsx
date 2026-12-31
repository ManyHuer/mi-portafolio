import { useTranslation } from 'react-i18next';
import RevealWords from '../components/RevealWords';
import { CatalogDiagram, IvysDiagram, PortfolioDiagram } from '../components/ProjectDiagrams';

function ProjectLink({ project }) {
  const { t } = useTranslation();
  const link = project.LINKS?.[0];

  if (!link) return null;

  return (
    <a
      className="project-link"
      href={link.HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('ARIA.REPO', { name: project.NAME })}
    >
      <span>{t('PROJECTS.REPO')}</span>
      <span aria-hidden="true">→</span>
    </a>
  );
}

function ProjectMeta({ project }) {
  return (
    <>
      <p className="project-meta">{project.TYPE}</p>
      <h3>{project.NAME}</h3>
      <p className="project-lede">{project.LEDE}</p>
    </>
  );
}

export default function Projects() {
  const { t } = useTranslation();
  const projects = t('PROJECTS.ITEMS', { returnObjects: true });

  if (!Array.isArray(projects)) return null;

  return (
    <section id="proyectos" className="sec" aria-labelledby="proyectos-title">
      <div className="wrap">
        <header className="sec-head">
          <RevealWords id="proyectos-title" text={t('NAV.PROJECTS')} />
          <p className="sec-lead">{t('PROJECTS.LEAD')}</p>
        </header>

        <div className="projects">
          {projects.map((project) => {
            if (project.ID === 'catalog') {
              return (
                <article className="project project--split reveal" key={project.ID}>
                  <div className="project-body">
                    <ProjectMeta project={project} />
                    <dl className="project-dl">
                      <div>
                        <dt>{t('PROJECTS.PROBLEM')}</dt>
                        <dd>{project.PROBLEM}</dd>
                      </div>
                      <div>
                        <dt>{t('PROJECTS.SOLUTION')}</dt>
                        <dd>{project.SOLUTION}</dd>
                      </div>
                    </dl>
                    <p className="project-stack">{project.STACK}</p>
                    {project.CHAIN.map((chain) => (
                      <p className="chain chain--inline" key={chain}>
                        {chain}
                      </p>
                    ))}
                    <ProjectLink project={project} />
                  </div>
                  <div className="project-art">
                    <CatalogDiagram />
                  </div>
                </article>
              );
            }

            if (project.ID === 'ivys') {
              return (
                <article className="project project--band reveal" key={project.ID}>
                  <div className="project-top">
                    <ProjectMeta project={project} />
                  </div>
                  <div className="project-flow">
                    <IvysDiagram />
                    <p className="chain">{project.CHAIN[0]}</p>
                  </div>
                  <div className="project-cols">
                    <dl className="project-dl">
                      <div>
                        <dt>{t('PROJECTS.PROBLEM')}</dt>
                        <dd>{project.PROBLEM}</dd>
                      </div>
                    </dl>
                    <dl className="project-dl">
                      <div>
                        <dt>{t('PROJECTS.SOLUTION')}</dt>
                        <dd>{project.SOLUTION}</dd>
                      </div>
                    </dl>
                  </div>
                  <p className="project-stack">{project.STACK}</p>
                  <ProjectLink project={project} />
                </article>
              );
            }

            return (
              <article className="project project--row reveal" key={project.ID}>
                <div className="project-body">
                  <ProjectMeta project={project} />
                  <p className="project-stack">{project.STACK}</p>
                  <ProjectLink project={project} />
                </div>
                <dl className="project-dl">
                  <div>
                    <dt>{t('PROJECTS.PROBLEM')}</dt>
                    <dd>{project.PROBLEM}</dd>
                  </div>
                  <div>
                    <dt>{t('PROJECTS.SOLUTION')}</dt>
                    <dd>{project.SOLUTION}</dd>
                  </div>
                </dl>
                <p className="chain chain--inline">{project.CHAIN[0]}</p>
                <div className="project-art">
                  <PortfolioDiagram />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
