import AnimateOnScroll from '../AnimateOnScroll/AnimateOnScroll';
import styles from './Projects.module.css';

const STAGGER_DELAY = 0.08;

export default function Projects({ projects }) {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>
        <AnimateOnScroll variant="fadeUp">
          <h2 className={styles.title}>Projects</h2>
        </AnimateOnScroll>
        <AnimateOnScroll variant="stagger" className={styles.grid}>
          {projects.map((project, i) => (
            <article
              key={project.id}
              className={styles.card}
              style={{ transitionDelay: `${i * STAGGER_DELAY}s` }}
            >
              <h3 className={styles.cardTitle}>{project.name}</h3>
              {(project.company || project.period) && (
                <p className={styles.meta}>
                  {project.company && <span className={styles.company}>{project.company}</span>}
                  {project.company && project.period && ' · '}
                  {project.period && <span className={styles.period}>{project.period}</span>}
                </p>
              )}
              <p className={styles.description}>{project.description}</p>
              <ul className={styles.techList}>
                {project.tech.map((t) => (
                  <li key={t} className={styles.tech}>
                    {t}
                  </li>
                ))}
              </ul>
              {(project.github || project.live) && (
                <div className={styles.actions}>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.btnSecondary}
                    >
                      GitHub
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.btnPrimary}
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </AnimateOnScroll>
      </div>
    </section>
  );
}
