import { useState } from 'react';
import AnimateOnScroll from '../AnimateOnScroll/AnimateOnScroll';
import styles from './Contact.module.css';

const CONTACTS_API = 'http://localhost:9001/api/contacts/create';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  message: '',
};

export default function Contact({ email, linkedIn, subtitle }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch(CONTACTS_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Request failed');
      await res.json();
      setForm(INITIAL_FORM);
      setStatus('success');
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className={styles.section}>
      <AnimateOnScroll className={styles.container} variant="fadeUp">
        <h2 className={styles.title}>Contact</h2>
        <p className={styles.subtitle}>
          {subtitle || 'Have a project in mind or want to connect? Send me a message.'}
        </p>
        {(email || linkedIn) && (
          <p className={styles.directLinks}>
            Or reach me at{' '}
            {email && (
              <a href={`mailto:${email}`} className={styles.directLink}>
                {email}
              </a>
            )}
            {email && linkedIn && ' · '}
            {linkedIn && (
              <a
                href={linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.directLink}
              >
                LinkedIn
              </a>
            )}
          </p>
        )}
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.field}>
            <label htmlFor="contact-fullName" className={styles.label}>
              Full name
            </label>
            <input
              id="contact-fullName"
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              required
              placeholder="Your full name"
              className={styles.input}
              disabled={status === 'loading'}
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="contact-email" className={styles.label}>
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
              className={styles.input}
              disabled={status === 'loading'}
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="contact-phone" className={styles.label}>
              Phone
            </label>
            <input
              id="contact-phone"
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Your phone number"
              className={styles.input}
              disabled={status === 'loading'}
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="contact-company" className={styles.label}>
              Company
            </label>
            <input
              id="contact-company"
              type="text"
              name="company"
              value={form.company}
              onChange={handleChange}
              placeholder="Your company (optional)"
              className={styles.input}
              disabled={status === 'loading'}
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="contact-message" className={styles.label}>
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              placeholder="Your message..."
              rows={4}
              className={styles.textarea}
              disabled={status === 'loading'}
            />
          </div>
          {status === 'success' && (
            <p className={styles.feedbackSuccess}>Thanks! Your message has been sent.</p>
          )}
          {status === 'error' && (
            <p className={styles.feedbackError}>Something went wrong. Please try again.</p>
          )}
          <button
            type="submit"
            className={styles.submitBtn}
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </AnimateOnScroll>
    </section>
  );
}
