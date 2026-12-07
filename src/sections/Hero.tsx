import FadeIn from '../components/FadeIn';
import FitHeading from '../components/FitHeading';
import LangSwitcher from '../components/LangSwitcher';
import Portrait3D from '../components/Portrait3D';
import Magnet from '../components/Magnet';
import { ContactButton } from '../components/Buttons';
import { useLang } from '../i18n';
import { useState } from 'react';

export default function Hero() {
  const { t, rtl } = useLang();
  const [excited, setExcited] = useState(false);
  const links = [
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#projects', label: t.nav.projects },
    { href: '#contact', label: t.nav.contact },
  ];
  return (
    <section className="relative flex h-screen min-h-[600px] flex-col" style={{ overflowX: 'clip' }}>
      <FadeIn as="nav" delay={0} y={-20} className="flex items-center justify-between gap-3 px-6 md:px-10 pt-6 md:pt-8">
        {links.map(l => (
          <a key={l.href} href={l.href} className="text-sm md:text-lg lg:text-[1.4rem] font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70">
            {l.label}
          </a>
        ))}
        <LangSwitcher />
      </FadeIn>

      <FadeIn delay={0.15} y={40} className={`${rtl ? 'mt-6 sm:mt-6 md:mt-2' : 'mt-6 sm:mt-4 md:-mt-5'} px-2 text-center`}>
        <h1>
          <FitHeading className="hero-heading font-black uppercase tracking-tight leading-none">{t.hero.hi}</FitHeading>
        </h1>
      </FadeIn>

      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-[42%] sm:-translate-y-1/2">
        <FadeIn delay={0.6} y={30} className="pointer-events-auto">
          <Portrait3D excited={excited} />
        </FadeIn>
      </div>

      <div className="relative z-20 mt-auto flex items-end justify-between gap-4 px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
        <FadeIn
          as="p"
          delay={0.35}
          y={20}
          className="max-w-[150px] sm:max-w-[220px] md:max-w-[280px] font-light uppercase tracking-wide leading-snug text-[#D7E2EA]"
          style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
        >
          {t.hero.tagline}
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <Magnet padding={60} strength={4}>
            <ContactButton label={t.contactBtn} onEnter={setExcited} />
          </Magnet>
        </FadeIn>
      </div>
    </section>
  );
}
