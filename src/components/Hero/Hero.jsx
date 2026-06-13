import styles from './Hero.module.css';

export default function Hero({
  name = 'Your Name',
  role = 'Java Full Stack Developer',
  intro = 'I build scalable backend systems and intuitive frontends. Passionate about clean code, microservices, and turning ideas into reliable software.',
  avatar,
  phone,
}) {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.heroBg} aria-hidden="true" />
      <div className={styles.wrapper}>
        <div className={styles.content}>
          <p className={styles.greeting}>Hi, I'm</p>
          <h1 className={styles.name}>{name}</h1>
          <p className={styles.role}>{role}</p>
          <p className={styles.intro}>{intro}</p>
          {phone && <p className={styles.phone}>📞 {phone}</p>}
          <div className={styles.actions}>
            <a href="#contact" className={styles.primaryBtn}>
              Contact Me
            </a>
            <a href="#projects" className={styles.secondaryBtn}>
              View Projects
            </a>
          </div>
        </div>
        {avatar && (
          <div className={styles.avatarWrap}>
            <div className={styles.avatarGlow} aria-hidden="true" />
            <img
              src={avatar}
              alt=""
              className={styles.avatar}
              width={280}
              height={280}
              fetchPriority="high"
            />
          </div>
        )}
      </div>
    </section>
  );
}
