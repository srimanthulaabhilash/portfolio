import { useRef, useState, useEffect } from 'react';
import styles from './AnimateOnScroll.module.css';

const defaultOptions = {
  rootMargin: '0px 0px -60px 0px',
  threshold: 0.1,
};

export default function AnimateOnScroll({
  children,
  className = '',
  variant = 'fadeUp',
  as: Component = 'div',
  options = defaultOptions,
}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setInView(true);
    }, options);

    observer.observe(el);
    return () => observer.disconnect();
  }, [options.rootMargin, options.threshold]);

  const baseClass = variant === 'stagger' ? styles.stagger : styles.fadeUp;
  const visibleClass = variant === 'stagger' ? styles.staggerVisible : styles.fadeUpVisible;

  return (
    <Component
      ref={ref}
      className={[baseClass, inView ? visibleClass : '', className].filter(Boolean).join(' ')}
    >
      {children}
    </Component>
  );
}
