import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import type { Transition } from 'motion/react';

interface LineMaskSplitProps {
  text: string;
  fontSize?: number;
  fontWeight?: number;
  color?: string;
  blurInitial?: number;
  opacityInitial?: number;
  rotateInitial?: number;
  scaleInitial?: number;
  translateYInitial?: number;
  staggerAmount?: number;
  transition: Transition;
  className?: string;
}

export function LineMaskSplit({
  text,
  fontSize = 25,
  fontWeight = 500,
  color = 'rgb(0, 0, 0)',
  blurInitial = 13,
  opacityInitial = 0.3,
  rotateInitial = 14,
  scaleInitial = 1.02,
  translateYInitial = 100,
  staggerAmount = 0.2,
  transition,
  className = '',
}: LineMaskSplitProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const [lines, setLines] = useState<string[]>([text]);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const computeLines = () => {
      const width = el.clientWidth;
      if (!width) {
        setLines([text]);
        return;
      }
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setLines([text]);
        return;
      }
      ctx.font = `${fontWeight} ${fontSize}px "Inter Display", "Inter", sans-serif`;
      const words = text.split(/\s+/);
      const built: string[] = [];
      let current = '';
      for (const word of words) {
        const probe = current ? `${current} ${word}` : word;
        if (ctx.measureText(probe).width > width && current) {
          built.push(current);
          current = word;
        } else {
          current = probe;
        }
      }
      if (current) built.push(current);
      setLines(built.length ? built : [text]);
    };

    computeLines();
    const ro = new ResizeObserver(computeLines);
    ro.observe(el);
    return () => ro.disconnect();
  }, [text, fontSize, fontWeight]);

  useEffect(() => {
    if (triggered) return;
    const check = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      if (centerY <= window.innerHeight && rect.bottom >= 0) {
        setTriggered(true);
      }
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check, { passive: true });
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [triggered]);

  return (
    <h1
      ref={containerRef}
      className={className}
      style={{
        fontFamily: '"Inter Display", "Inter", sans-serif',
        fontSize: `${fontSize}px`,
        fontWeight,
        lineHeight: '130%',
        color,
        width: '100%',
      }}
    >
      {lines.map((line, idx) => (
        <span
          key={`${idx}-${line.slice(0, 12)}`}
          style={{
            display: 'block',
            overflow: 'hidden',
          }}
        >
          <motion.span
            style={{ display: 'block', transformOrigin: 'left bottom' }}
            initial={{
              opacity: opacityInitial,
              filter: `blur(${blurInitial}px)`,
              rotate: rotateInitial,
              scale: scaleInitial,
              y: translateYInitial,
            }}
            animate={
              triggered
                ? {
                    opacity: 1,
                    filter: 'blur(0px)',
                    rotate: 0,
                    scale: 1,
                    y: 0,
                  }
                : {
                    opacity: opacityInitial,
                    filter: `blur(${blurInitial}px)`,
                    rotate: rotateInitial,
                    scale: scaleInitial,
                    y: translateYInitial,
                  }
            }
            transition={{
              ...transition,
              delay: idx * staggerAmount,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
