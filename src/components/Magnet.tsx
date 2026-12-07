import { useEffect, useRef, useState, type ReactNode } from 'react';

export default function Magnet({ children, padding = 80, strength = 3, className = '' }: { children: ReactNode; padding?: number; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, on: false });
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const inside = Math.abs(e.clientX - cx) < r.width / 2 + padding && Math.abs(e.clientY - cy) < r.height / 2 + padding;
      setPos(inside ? { x: (e.clientX - cx) / strength, y: (e.clientY - cy) / strength, on: true } : { x: 0, y: 0, on: false });
    };
    addEventListener('pointermove', move, { passive: true });
    return () => removeEventListener('pointermove', move);
  }, [padding, strength]);
  return (
    <div ref={ref} className={className} style={{ display: 'inline-block' }}>
      <div style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`, transition: pos.on ? 'transform 0.3s ease-out' : 'transform 0.6s ease-in-out', willChange: 'transform' }}>
        {children}
      </div>
    </div>
  );
}
