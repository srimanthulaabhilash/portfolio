import AnimateOnScroll from '../AnimateOnScroll/AnimateOnScroll';
import styles from './Skills.module.css';

const STAGGER_DELAY = 0.06;

export default function Skills({ groups }) {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.container}>
        <AnimateOnScroll variant="fadeUp">
          <h2 className={styles.title}>Skills</h2>
        </AnimateOnScroll>
        <AnimateOnScroll variant="stagger" className={styles.grid}>
          {groups.map((group, i) => (
            <div
              key={group.title}
              className={styles.card}
              style={{ transitionDelay: `${i * STAGGER_DELAY}s` }}
            >
              <h3 className={styles.cardTitle}>{group.title}</h3>
              <ul className={styles.badges}>
                {group.items.map((skill) => (
                  <li key={skill}>
                    <span className={styles.badge}>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </AnimateOnScroll>
      </div>
    </section>
  );
}
