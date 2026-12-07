import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

// Grows a one-line heading to fill its container (capped by maxVw), whatever the language.
export default function FitHeading({ children, maxVw = 17.5, className = '' }: { children: ReactNode; maxVw?: number; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const txt = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState<number | null>(null);
  useLayoutEffect(() => {
    const fit = () => {
      const b = box.current, t = txt.current; if (!b || !t) return;
      t.style.fontSize = '100px';
      const w = t.scrollWidth || 1;
      const next = Math.min((b.clientWidth / w) * 100 * 0.98, (innerWidth * maxVw) / 100);
      t.style.fontSize = `${next}px`;
      setSize(next);
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit); if (box.current) ro.observe(box.current);
    return () => ro.disconnect();
  }, [children, maxVw]);
  return (
    <div ref={box} className="w-full" style={{ overflowX: 'clip' }}>
      <span ref={txt} className={`inline-block whitespace-nowrap ${className}`} style={{ fontSize: size ? `${size}px` : '14vw' }}>
        {children}
      </span>
    </div>
  );
}
