import FadeIn from '../components/FadeIn';
import { useLang } from '../i18n';

export default function Process() {
  const { t } = useLang();
  return (
    <section className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      <FadeIn as="h2" className="hero-heading text-center font-black uppercase leading-none tracking-tight mb-6" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
        {t.process.heading}
      </FadeIn>
      <FadeIn as="p" delay={0.1} className="mx-auto mb-14 md:mb-20 max-w-2xl text-center font-light uppercase tracking-widest text-[#D7E2EA]/60" style={{ fontSize: 'clamp(0.85rem, 1.4vw, 1.1rem)' }}>
        {t.process.intro}
      </FadeIn>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
        {t.process.steps.map((s, i) => (
          <FadeIn key={i} delay={i * 0.1} className="flex flex-col gap-4 rounded-[32px] border-2 border-[#D7E2EA]/20 p-6 transition-colors duration-300 hover:border-[#D7E2EA]/70">
            <span dir="ltr" className="hero-heading font-black leading-none" style={{ fontSize: 'clamp(2.6rem, 5vw, 72px)', textAlign: 'start' }}>{String(i + 1).padStart(2, '0')}</span>
            <h3 className="text-lg md:text-xl font-medium uppercase leading-tight text-[#D7E2EA]">{s.name}</h3>
            <p className="text-sm font-light leading-relaxed text-[#D7E2EA]/65">{s.desc}</p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
