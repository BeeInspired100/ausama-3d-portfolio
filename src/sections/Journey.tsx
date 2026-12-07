import FadeIn from '../components/FadeIn';
import { STACK_NAMES, useLang } from '../i18n';

export default function Journey() {
  const { t } = useLang();
  return (
    <section className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] bg-white px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 text-[#0C0C0C]">
      <FadeIn as="h2" className="text-center font-black uppercase leading-none tracking-tight mb-6" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
        {t.journey.heading}
      </FadeIn>
      <FadeIn as="p" delay={0.1} className="mx-auto mb-14 md:mb-20 max-w-2xl text-center font-light leading-relaxed opacity-60" style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.25rem)' }}>
        {t.journey.intro}
      </FadeIn>
      <div className="mx-auto max-w-5xl">
        {t.journey.items.map((j, i) => (
          <FadeIn key={i} delay={i * 0.1} className="grid grid-cols-1 items-baseline gap-1 sm:grid-cols-[1fr_auto] sm:gap-6 py-6 sm:py-8" style={{ borderTop: '1px solid rgba(12,12,12,0.15)' }}>
            <div className="flex flex-col gap-1">
              <h3 className="font-medium uppercase leading-tight" style={{ fontSize: 'clamp(1.1rem, 2.4vw, 2.2rem)' }}>{j.role}</h3>
              <span className="font-light opacity-60" style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.2rem)' }}>{j.org}</span>
            </div>
            <span className="text-sm sm:text-base font-medium uppercase tracking-widest text-[#7621B0]">{j.years}</span>
          </FadeIn>
        ))}
      </div>

      <FadeIn as="h3" className="mt-24 md:mt-32 text-center font-black uppercase leading-none tracking-tight mb-6" style={{ fontSize: 'clamp(2.4rem, 8vw, 110px)' }}>
        {t.journey.stackHeading}
      </FadeIn>
      <FadeIn as="p" delay={0.1} className="mx-auto mb-12 max-w-2xl text-center font-light leading-relaxed opacity-60" style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.25rem)' }}>
        {t.journey.stackIntro}
      </FadeIn>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STACK_NAMES.map((name, i) => (
          <FadeIn
            key={name}
            delay={i * 0.08}
            className={`group rounded-[32px] bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA] transition-transform duration-300 hover:-translate-y-1.5 ${i === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
          >
            <div className="mb-4 h-1.5 w-12 rounded-full" style={{ background: 'linear-gradient(90deg, #B600A8, #7621B0, #BE4C00)' }} />
            <h4 dir="ltr" className="mb-2 text-xl md:text-2xl font-semibold" style={{ textAlign: 'start' }}>{name}</h4>
            <p className="text-sm md:text-base font-light leading-relaxed text-[#D7E2EA]/70">{t.journey.stack[i]}</p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
