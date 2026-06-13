import AnimateOnScroll from '../AnimateOnScroll/AnimateOnScroll';
import styles from './Contact.module.css';

export default function Contact({ email, phone, linkedIn, subtitle }) {
  const handleEmailClick = () => {
    const subject = 'Portfolio Contact';
    const body = 'Hi Abhilash,\n\nI came across your portfolio and wanted to connect with you regarding...\n\nBest regards';
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className={styles.section}>
      <AnimateOnScroll className={styles.container} variant="fadeUp">
        <h2 className={styles.title}>Contact</h2>
        <p className={styles.subtitle}>
          {subtitle || 'Have a project in mind or want to connect? Send me a message.'}
        </p>
        
        <div className={styles.contactCards}>
          {email && (
            <a href={`mailto:${email}`} className={styles.contactCard}>
              <div className={styles.icon}>📧</div>
              <h3 className={styles.cardTitle}>Email</h3>
              <p className={styles.cardValue}>{email}</p>
            </a>
          )}
          
          {phone && (
            <a href={`tel:${phone}`} className={styles.contactCard}>
              <div className={styles.icon}>📞</div>
              <h3 className={styles.cardTitle}>Phone</h3>
              <p className={styles.cardValue}>{phone}</p>
            </a>
          )}
          
          {linkedIn && (
            <a
              href={linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactCard}
            >
              <div className={styles.icon}>💼</div>
              <h3 className={styles.cardTitle}>LinkedIn</h3>
              <p className={styles.cardValue}>Connect with me</p>
            </a>
          )}
        </div>

        <button onClick={handleEmailClick} className={styles.ctaButton}>
          Send me a message
        </button>
      </AnimateOnScroll>
    </section>
  );
}
