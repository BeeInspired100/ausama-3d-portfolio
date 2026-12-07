import FadeIn from '../components/FadeIn';
import { useLang } from '../i18n';

export default function Services() {
  const { t } = useLang();
  return (
    <section id="services" className="relative z-10 bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      <FadeIn as="h2" className="text-center font-black uppercase leading-none tracking-tight mb-6" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
        {t.services.heading}
      </FadeIn>
      <FadeIn as="p" delay={0.1} className="mx-auto mb-16 sm:mb-20 md:mb-28 max-w-2xl text-center font-light leading-relaxed opacity-60" style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.25rem)' }}>
        {t.services.intro}
      </FadeIn>
      <div className="mx-auto max-w-5xl">
        {t.services.items.map((s, i) => (
          <FadeIn key={i} delay={i * 0.1} className="flex items-start gap-5 sm:gap-8 md:gap-12 py-8 sm:py-10 md:py-12" style={{ borderTop: '1px solid rgba(12, 12, 12, 0.15)', ...(i === t.services.items.length - 1 ? { borderBottom: '1px solid rgba(12, 12, 12, 0.15)' } : {}) }}>
            <span dir="ltr" className="font-black leading-none text-[#0C0C0C]" style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}>{String(i + 1).padStart(2, '0')}</span>
            <div className="flex flex-col gap-3 pt-1 sm:pt-3">
              <h3 className="font-medium uppercase leading-tight" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>{s.name}</h3>
              <ul className="flex max-w-2xl flex-col gap-1.5">
                {s.bullets.map(b => (
                  <li key={b} className="flex gap-2.5 font-light leading-relaxed opacity-60" style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}>
                    <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#B600A8]" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
