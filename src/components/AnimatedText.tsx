import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef, type CSSProperties } from 'react';
import { useLang } from '../i18n';

function Piece({ text, range, progress }: { text: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span style={{ position: 'relative', display: 'inline' }}>
      <span style={{ visibility: 'hidden' }}>{text}</span>
      <motion.span style={{ position: 'absolute', insetInlineStart: 0, top: 0, opacity, whiteSpace: 'pre' }}>{text}</motion.span>
    </span>
  );
}

function Word({ text, range, progress }: { text: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return <motion.span style={{ opacity }}>{text}</motion.span>;
}

// Character-by-character scroll reveal. Hebrew and Arabic mix right-to-left and left-to-right words,
// and Arabic letters join, so those are revealed word by word with plain inline spans that keep bidi intact.
export default function AnimatedText({ text, className, style }: { text: string; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { lang } = useLang();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] });
  const words = lang !== 'en';
  const parts = words ? text.split(/(\s+)/) : Array.from(text);
  const n = parts.length;
  return (
    <p ref={ref} className={className} style={style}>
      {parts.map((p, i) =>
        /^\s+$/.test(p) ? <span key={i}>{p}</span> : words ? <Word key={i} text={p} range={[i / n, (i + 1) / n]} progress={scrollYProgress} /> : <Piece key={i} text={p} range={[i / n, (i + 1) / n]} progress={scrollYProgress} />,
      )}
    </p>
  );
}
