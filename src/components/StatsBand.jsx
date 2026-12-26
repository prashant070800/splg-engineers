import React, { useEffect, useRef, useState } from 'react';
import { STATS, SITE_ASSETS } from '../data/siteData';

function Counter({ target, suffix, active }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    let current = 0;
    const steps = 60;
    const inc = target / steps;
    const timer = setInterval(() => {
      current += inc;
      if (current >= target) {
        setValue(target);
        clearInterval(timer);
      } else {
        setValue(Math.floor(current));
      }
    }, 20);
    return () => clearInterval(timer);
  }, [active, target]);

  return (
    <span className="font-display text-6xl sm:text-7xl font-bold text-brand-red leading-none">
      {value}
      {suffix}
    </span>
  );
}

export default function StatsBand({ showHeader = true }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} aria-label="Company stats">
      {showHeader && (
        <div className="bg-white pt-16 pb-10">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <span className="section-kicker">Engineering Excellence at Sea</span>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase text-brand-dark leading-none">
              Advanced Hydraulic, Marine &amp; Dry Dock Solutions
            </h2>
          </div>
        </div>
      )}
      <div className="relative overflow-hidden bg-brand-dark py-16">
        <img
          src={SITE_ASSETS.statsBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-brand-dark/80" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col items-center p-2">
                <Counter target={s.value} suffix={s.suffix} active={visible} />
                <span className="mt-2 font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest text-white">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
