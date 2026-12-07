import { motion } from 'framer-motion';
import type { ReactNode, CSSProperties } from 'react';

type Tag = 'div' | 'section' | 'p' | 'h1' | 'h2' | 'h3' | 'span' | 'li' | 'nav' | 'img' | 'a' | 'article' | 'form';
const cache: Partial<Record<Tag, ReturnType<typeof motion.create>>> = {};
const get = (as: Tag) => (cache[as] ??= motion.create(as));

type Props = {
  as?: Tag; delay?: number; duration?: number; x?: number; y?: number;
  className?: string; style?: CSSProperties; children?: ReactNode; [k: string]: unknown;
};

export default function FadeIn({ as = 'div', delay = 0, duration = 0.7, x = 0, y = 30, className, style, children, ...rest }: Props) {
  const M = get(as) as React.ElementType;
  return (
    <M
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
      style={style}
      {...rest}
    >
      {children}
    </M>
  );
}
