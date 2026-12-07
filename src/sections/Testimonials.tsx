import { useState } from 'react';
import { Play, Quote } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import { CONTACT, IMG, useLang } from '../i18n';

// The one-file preview build can't embed YouTube, so there the video opens on YouTube instead.
const SINGLE = import.meta.env.MODE === 'single';

export default function Testimonials() {
  const { t } = useLang();
  const [playing, setPlaying] = useState(false);
  return (
    <section className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] bg-white px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 text-[#0C0C0C]">
      <FadeIn as="h2" className="text-center font-black uppercase leading-none tracking-tight mb-6" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
        {t.testimonials.heading}
      </FadeIn>
      <FadeIn as="p" delay={0.1} className="mx-auto mb-14 md:mb-20 max-w-2xl text-center font-light leading-relaxed opacity-60" style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.25rem)' }}>
        {t.testimonials.intro}
      </FadeIn>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-2">
        {t.testimonials.items.map((q, i) => (
          <FadeIn key={i} delay={(i % 2) * 0.1} className="flex flex-col justify-between gap-8 rounded-[36px] sm:rounded-[44px] bg-[#0C0C0C] p-6 sm:p-8 md:p-10 text-[#D7E2EA]">
            <div className="flex flex-col gap-4">
              <Quote className="h-8 w-8 text-[#B600A8]" />
              <p className="font-light leading-relaxed" style={{ fontSize: 'clamp(0.95rem, 1.4vw, 1.15rem)' }}>{q.quote}</p>
            </div>
            <div className="flex items-center gap-4">
              <img src={IMG.avatars[i]} alt={q.name} loading="lazy" className="h-12 w-12 sm:h-14 sm:w-14 rounded-full object-cover ring-2 ring-[#D7E2EA]/40" />
              <div className="flex flex-col">
                <span className="font-medium uppercase tracking-wide">{q.name}</span>
                <span className="text-sm font-light text-[#D7E2EA]/60">{q.role}</span>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      <FadeIn className="mx-auto mt-6 max-w-6xl">
        <div className="relative aspect-video w-full overflow-hidden rounded-[36px] sm:rounded-[50px] md:rounded-[60px] bg-black">
          {SINGLE ? (
            <a href={`https://www.youtube.com/watch?v=${CONTACT.youtubeId}`} target="_blank" rel="noreferrer" className="group absolute inset-0 block h-full w-full" aria-label={t.testimonials.videoLabel}>
              <img src={IMG.video} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-black/30" />
              <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-full px-7 py-4 text-white font-medium uppercase tracking-widest transition-transform duration-300 group-hover:scale-110" style={{ background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)', outline: '2px solid white', outlineOffset: '-3px' }}>
                <Play className="h-5 w-5 fill-white" /> {t.testimonials.videoLabel}
              </span>
            </a>
          ) : playing ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${CONTACT.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
              title="Video"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button onClick={() => setPlaying(true)} className="group absolute inset-0 h-full w-full" aria-label={t.testimonials.videoLabel}>
              <img src={IMG.video} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-black/30" />
              <span
                className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-full px-7 py-4 text-white font-medium uppercase tracking-widest transition-transform duration-300 group-hover:scale-110"
                style={{ background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)', outline: '2px solid white', outlineOffset: '-3px' }}
              >
                <Play className="h-5 w-5 fill-white" /> {t.testimonials.videoLabel}
              </span>
            </button>
          )}
        </div>
      </FadeIn>
    </section>
  );
}
