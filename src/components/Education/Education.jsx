import AnimateOnScroll from '../AnimateOnScroll/AnimateOnScroll';
import styles from './Education.module.css';

const STAGGER_DELAY = 0.1;

export default function Education({ education }) {
  return (
    <section id="education" className={styles.section}>
      <div className={styles.container}>
        <AnimateOnScroll variant="fadeUp">
          <h2 className={styles.title}>Education</h2>
        </AnimateOnScroll>
        <AnimateOnScroll variant="stagger" className={styles.grid}>
          {education.map((edu, i) => (
            <article
              key={edu.id}
              className={styles.card}
              style={{ transitionDelay: `${i * STAGGER_DELAY}s` }}
            >
              <h3 className={styles.degree}>{edu.degree}</h3>
              <p className={styles.institution}>{edu.institution}</p>
              <p className={styles.location}>{edu.location}</p>
              <p className={styles.period}>{edu.period}</p>
              {edu.gpa && <p className={styles.gpa}>GPA: {edu.gpa}</p>}
            </article>
          ))}
        </AnimateOnScroll>
      </div>
    </section>
  );
}
