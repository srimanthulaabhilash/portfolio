import AnimateOnScroll from '../AnimateOnScroll/AnimateOnScroll';
import styles from './Certifications.module.css';

const STAGGER_DELAY = 0.1;

export default function Certifications({ certifications }) {
  return (
    <section id="certifications" className={styles.section}>
      <div className={styles.container}>
        <AnimateOnScroll variant="fadeUp">
          <h2 className={styles.title}>Certifications</h2>
        </AnimateOnScroll>
        <AnimateOnScroll variant="stagger" className={styles.grid}>
          {certifications.map((cert, i) => (
            <article
              key={cert.id}
              className={styles.card}
              style={{ transitionDelay: `${i * STAGGER_DELAY}s` }}
            >
              <h3 className={styles.name}>{cert.name}</h3>
              <p className={styles.issuer}>{cert.issuer}</p>
              {cert.year && <p className={styles.year}>{cert.year}</p>}
            </article>
          ))}
        </AnimateOnScroll>
      </div>
    </section>
  );
}
