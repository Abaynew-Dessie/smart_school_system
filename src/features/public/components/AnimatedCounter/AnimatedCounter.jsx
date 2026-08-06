import React, { useEffect, useRef, useState } from 'react';

export const AnimatedCounter = ({ value, duration = 2000, className }) => {
  const ref = useRef(null);
  const started = useRef(false);
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const str = String(value).replace(/,/g, '');
    const match = str.match(/^([\d.]+)\s*([+%]?)$/);
    const target = match ? parseFloat(match[1]) : 0;
    const suffix = match ? match[2] : '';
    const hasDecimal = str.includes('.');

    const animate = () => {
      const startTime = performance.now();
      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        const formatted = hasDecimal
          ? current.toFixed(1)
          : Math.round(current).toLocaleString('en-US');
        setDisplay(`${formatted}${suffix}`);
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
};
