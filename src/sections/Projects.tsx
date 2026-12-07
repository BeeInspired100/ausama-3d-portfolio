import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import FadeIn from '../components/FadeIn';
import { LiveProjectButton } from '../components/Buttons';
import { PROJECT_MEDIA, useLang, type Copy } from '../i18n';

type P = Copy['projects']['items'][number];

function Card({ p, i, total, progress }: { p: P; i: number; total: number; progress: MotionValue<number> }) {
  const { t } = useLang();
  const targetScale = 1 - (total - 1 - i) * 0.03;
  const scale = useTransform(progress, [i / total, 1], [1, targetScale]);
  const media = PROJECT_MEDIA[i];
  const meta = [
    [t.projects.meta.client, p.client],
    [t.projects.meta.year, p.year],
    [t.projects.meta.industry, p.industry],
    [t.projects.meta.duration, p.duration],
  ];
  return (
    <div className="sticky top-24 md:top-32 flex h-[85vh] min-h-[640px] items-start justify-center">
      <motion.article
        style={{ scale, top: `${i * 28}px` }}
        className="relative w-full max-w-6xl origin-top rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8"
      >
        <div className="mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-4 px-2">
          <div className="flex items-center gap-4 sm:gap-6">
            <span dir="ltr" className="hero-heading font-black leading-none" style={{ fontSize: 'clamp(3rem, 8vw, 120px)' }}>{String(i + 1).padStart(2, '0')}</span>
            <div className="flex flex-col gap-1">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60">{p.category}</span>
              <h3 className="font-medium uppercase leading-tight text-[#D7E2EA]" style={{ fontSize: 'clamp(1.1rem, 2.4vw, 2.2rem)' }}>{p.name}</h3>
            </div>
          </div>
          {media.link && <LiveProjectButton label={t.liveBtn} href={media.link} />}
        </div>
        <div className="flex flex-col gap-3 sm:gap-4 md:flex-row">
          <div className="flex flex-col gap-3 sm:gap-4 md:w-[40%]">
            <div className="grid grid-cols-2 gap-2 sm:gap-3 rounded-[28px] sm:rounded-[36px] bg-[#D7E2EA]/[0.06] p-4 sm:p-6">
              {meta.map(([k, v]) => (
                <div key={k} className="flex flex-col gap-0.5">
                  <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/50">{k}</span>
                  <span className="text-sm sm:text-base font-medium text-[#D7E2EA]">{v}</span>
                </div>
              ))}
            </div>
            <p className="flex-1 rounded-[28px] sm:rounded-[36px] bg-[#D7E2EA]/[0.06] p-4 sm:p-6 text-sm md:text-[0.95rem] lg:text-base font-light leading-relaxed text-[#D7E2EA]/80">
              {p.desc}
            </p>
          </div>
          <div className="md:w-[60%]">
            <img
              src={media.image}
              alt={p.name}
              loading="lazy"
              className="h-[clamp(220px,34vw,520px)] w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover"
              style={{ objectPosition: i === 0 ? '50% 22%' : '50% 0%' }}
            />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function Projects() {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const items = t.projects.items;
  return (
    <section id="projects" className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] bg-[#0C0C0C] px-4 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-10">
      <FadeIn as="h2" className="hero-heading text-center font-black uppercase leading-none tracking-tight mb-6" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
        {t.projects.heading}
      </FadeIn>
      <FadeIn as="p" delay={0.1} className="mx-auto mb-12 md:mb-16 max-w-2xl text-center font-light leading-relaxed text-[#D7E2EA]/60" style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.25rem)' }}>
        {t.projects.intro}
      </FadeIn>
      <div ref={ref}>
        {items.map((p, i) => <Card key={i} p={p} i={i} total={items.length} progress={scrollYProgress} />)}
      </div>
    </section>
  );
}
