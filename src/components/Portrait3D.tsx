import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';
import { IMG, useLang } from '../i18n';

// A floating 3D portrait card: it tilts toward the cursor anywhere on the page, floats gently,
// and its glow warms up while the Contact Me button is hovered.
export default function Portrait3D({ excited }: { excited: boolean }) {
  const { t, rtl } = useLang();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 18 }), sy = useSpring(my, { stiffness: 120, damping: 18 });
  const rotY = useTransform(sx, [-1, 1], [-16, 16]);
  const rotX = useTransform(sy, [-1, 1], [12, -12]);
  const shineX = useTransform(sx, [-1, 1], ['20%', '80%']);
  const shineY = useTransform(sy, [-1, 1], ['15%', '85%']);
  const shine = useTransform([shineX, shineY], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.28), transparent 55%)`);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const move = (e: PointerEvent) => {
      mx.set(Math.max(-1, Math.min(1, (e.clientX / innerWidth) * 2 - 1)));
      my.set(Math.max(-1, Math.min(1, (e.clientY / innerHeight) * 2 - 1)));
    };
    const leave = () => { mx.set(0); my.set(0); };
    addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => { removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); };
  }, [mx, my]);

  return (
    <div className="relative w-[230px] sm:w-[300px] md:w-[360px] lg:w-[clamp(320px,52vh,30vw)]" style={{ perspective: 1200, animation: 'float-y 6s ease-in-out infinite' }}>
      {/* glow */}
      <div
        aria-hidden
        className="absolute -inset-[12%] rounded-full blur-3xl transition-opacity duration-500"
        style={{ background: 'radial-gradient(circle, rgba(182,0,168,0.55) 0%, rgba(118,33,176,0.35) 40%, transparent 70%)', opacity: excited ? 1 : 0.45 }}
      />
      <motion.div style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }} className="relative">
        {/* spinning gradient ring behind the card */}
        <div aria-hidden className="absolute -inset-[3px] rounded-[44px] sm:rounded-[52px] overflow-hidden" style={{ transform: 'translateZ(-30px)' }}>
          <div className="absolute -inset-[50%]" style={{ background: 'conic-gradient(from 0deg, #18011F, #B600A8, #7621B0, #BE4C00, #18011F)', animation: 'spin-slow 8s linear infinite' }} />
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[42px] sm:rounded-[50px] bg-[#1a1a1a]" style={{ transform: 'translateZ(0)' }}>
          <img
            src={IMG.portrait}
            alt={t.footer.fullName}
            onLoad={() => setLoaded(true)}
            draggable={false}
            className="h-full w-full select-none object-cover transition-opacity duration-700"
            style={{ objectPosition: '50% 20%', opacity: loaded ? 1 : 0, transform: 'scale(1.35)', transformOrigin: '50% 25%' }}
          />
          <div aria-hidden className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 55%, rgba(12,12,12,0.85) 100%)' }} />
          <motion.div aria-hidden className="absolute inset-0 mix-blend-overlay" style={{ background: shine }} />
        </div>
        {/* floating chips in front of the card */}
        <div
          className="absolute -bottom-4 sm:-bottom-5 flex gap-2"
          style={{ transform: 'translateZ(70px)', [rtl ? 'right' : 'left']: '-8%' } as React.CSSProperties}
        >
          {t.hero.roles.map((r, i) => (
            <span
              key={r}
              className="rounded-full px-3 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-widest whitespace-nowrap shadow-xl"
              style={i === 0 ? { background: '#D7E2EA', color: '#0C0C0C' } : { background: '#0C0C0C', color: '#D7E2EA', border: '1.5px solid #D7E2EA' }}
            >
              {r}
            </span>
          ))}
        </div>
        <div
          className="absolute -top-3 sm:-top-4 flex items-center gap-2 rounded-full bg-[#0C0C0C]/90 px-3 py-1.5 text-[10px] sm:text-xs font-medium text-[#D7E2EA] shadow-xl border border-[#D7E2EA]/25"
          style={{ transform: 'translateZ(50px)', [rtl ? 'left' : 'right']: '-6%' } as React.CSSProperties}
        >
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
          {t.hero.available}
        </div>
      </motion.div>
    </div>
  );
}
