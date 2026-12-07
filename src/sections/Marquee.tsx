import { useEffect, useRef, useState } from 'react';
import { MARQUEE } from '../i18n';

// One row of real project imagery that slides with page scroll (only 5 real images exist, so a single row).
export default function Marquee() {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const on = () => { const el = ref.current; if (!el) return; setOffset((scrollY - (el.getBoundingClientRect().top + scrollY) + innerHeight) * 0.3); };
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  const row = [...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE];
  return (
    <section ref={ref} dir="ltr" className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden">
      <div className="flex flex-col gap-3">
        <div className="flex gap-3" style={{ transform: `translateX(${offset - 900}px)`, willChange: 'transform' }}>
          {row.map((src, i) => (
            <img key={i} src={src} alt="" loading="lazy" className="h-[200px] w-[310px] sm:h-[270px] sm:w-[420px] shrink-0 rounded-2xl object-cover" style={{ objectPosition: '50% 30%' }} />
          ))}
        </div>
        <div className="flex gap-3" style={{ transform: `translateX(${-(offset - 200) - 900}px)`, willChange: 'transform' }}>
          {[...row].reverse().map((src, i) => (
            <img key={i} src={src} alt="" loading="lazy" className="h-[200px] w-[310px] sm:h-[270px] sm:w-[420px] shrink-0 rounded-2xl object-cover" style={{ objectPosition: '50% 30%' }} />
          ))}
        </div>
      </div>
    </section>
  );
}
