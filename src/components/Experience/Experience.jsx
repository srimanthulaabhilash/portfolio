import AnimateOnScroll from '../AnimateOnScroll/AnimateOnScroll';
import styles from './Experience.module.css';

const STAGGER_DELAY = 0.1;

export default function Experience({ experience }) {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container}>
        <AnimateOnScroll variant="fadeUp">
          <h2 className={styles.title}>Experience</h2>
        </AnimateOnScroll>
        <AnimateOnScroll variant="stagger" className={styles.timeline}>
          {experience.map((exp, i) => (
            <article
              key={exp.id}
              className={styles.card}
              style={{ transitionDelay: `${i * STAGGER_DELAY}s` }}
            >
              <div className={styles.header}>
                <h3 className={styles.title}>{exp.title}</h3>
                <span className={styles.period}>{exp.period}</span>
              </div>
              <p className={styles.company}>{exp.company} | {exp.location}</p>
              <p className={styles.description}>{exp.description}</p>
            </article>
          ))}
        </AnimateOnScroll>
      </div>
    </section>
  );
}
