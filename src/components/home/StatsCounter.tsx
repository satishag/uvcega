
import React from 'react';

type Stat = {
  id: number;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

const stats: Stat[] = [
  {
    id: 1,
    value: 7,
    suffix: "",
    label: "Years",
  },
  {
    id: 2,
    value: 2500,
    suffix: "+",
    label: "Members",
  },
  {
    id: 3,
    value: 1.5,
    decimals: 1,
    prefix: "₹",
    suffix: " Crores+",
    label: "Worth of Initiatives",
  },
  {
    id: 4,
    value: 2000,
    suffix: "+",
    label: "Students Supported",
  },
];

const useCountUp = (target: number, decimals: number, started: boolean, duration = 2000) => {
  const [value, setValue] = React.useState(0);

  React.useEffect(() => {
    if (!started) return;
    let raf: number;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, target, duration]);

  return decimals > 0
    ? value.toFixed(decimals)
    : Math.round(value).toLocaleString('en-IN');
};

const StatItem: React.FC<{ stat: Stat; started: boolean }> = ({ stat, started }) => {
  const display = useCountUp(stat.value, stat.decimals ?? 0, started);

  return (
    <div className="text-center px-4">
      <div className="text-4xl md:text-5xl font-bold text-alumni-gold font-playfair">
        {stat.prefix}
        {display}
        {stat.suffix}
      </div>
      <div className="mt-2 text-white/85 text-sm md:text-base font-medium uppercase tracking-wide">
        {stat.label}
      </div>
    </div>
  );
};

const StatsCounter = () => {
  const sectionRef = React.useRef<HTMLElement>(null);
  const [started, setStarted] = React.useState(false);

  React.useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-14 bg-gradient-to-r from-alumni-navy to-alumni-blue"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat) => (
            <StatItem key={stat.id} stat={stat} started={started} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
