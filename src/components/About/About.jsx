import AnimateOnScroll from '../AnimateOnScroll/AnimateOnScroll';
import styles from './About.module.css';

export default function About({ summary, focus }) {
  return (
    <section id="about" className={styles.section}>
      <AnimateOnScroll className={styles.container} variant="fadeUp">
        <h2 className={styles.title}>About</h2>
        <p className={styles.summary}>{summary}</p>
        {focus && <p className={styles.focus}>{focus}</p>}
      </AnimateOnScroll>
    </section>
  );
}
