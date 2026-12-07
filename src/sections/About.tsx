import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';
import { ContactButton } from '../components/Buttons';
import { useLang } from '../i18n';

const F = 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/';
const headingStyle = { fontSize: 'clamp(3rem, 12vw, 160px)' };

export default function About() {
  const { t } = useLang();
  return (
    <section id="about" className="relative flex min-h-screen flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20" style={{ overflowX: 'clip' }}>
      <FadeIn delay={0.1} x={-80} y={0} duration={0.9} className="pointer-events-none absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px]">
        <img src={F + 'moon_icon.11395d36.png'} alt="" style={{ animation: 'float-y 7s ease-in-out infinite' }} />
      </FadeIn>
      <FadeIn delay={0.25} x={-80} y={0} duration={0.9} className="pointer-events-none absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px]">
        <img src={F + 'p59_1.4659672e.png'} alt="" style={{ animation: 'float-y 8s ease-in-out infinite' }} />
      </FadeIn>
      <FadeIn delay={0.15} x={80} y={0} duration={0.9} className="pointer-events-none absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px]">
        <img src={F + 'lego_icon-1.703bb594.png'} alt="" style={{ animation: 'float-y 6.5s ease-in-out infinite' }} />
      </FadeIn>
      <FadeIn delay={0.3} x={80} y={0} duration={0.9} className="pointer-events-none absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px]">
        <img src={F + 'Group_134-1.2e04f3ce.png'} alt="" style={{ animation: 'float-y 7.5s ease-in-out infinite' }} />
      </FadeIn>

      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn as="h2" delay={0} y={40} className="hero-heading text-center font-black uppercase leading-none tracking-tight" style={headingStyle}>
            {t.about.heading}
          </FadeIn>
          <AnimatedText
            text={t.about.text}
            className="max-w-[620px] text-center font-medium leading-relaxed text-[#D7E2EA]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
          <FadeIn as="p" className="text-center text-sm md:text-base font-light uppercase tracking-widest text-[#D7E2EA]/60">{t.about.motto}</FadeIn>
        </div>

        <div className="grid w-full max-w-5xl grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
          {t.about.stats.map((s, i) => (
            <FadeIn key={s.value} delay={i * 0.1} className="flex flex-col items-center gap-2 text-center">
              <span dir="ltr" className="hero-heading font-black leading-none" style={{ fontSize: 'clamp(3rem, 7vw, 96px)' }}>{s.value.replace(/^\+(\d+)$/, '$1+')}</span>
              <span className="max-w-[260px] text-sm md:text-base font-light leading-snug text-[#D7E2EA]/70">{s.label}</span>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <ContactButton label={t.contactBtn} />
        </FadeIn>
      </div>
    </section>
  );
}
