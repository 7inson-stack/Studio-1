import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { TRANSITIONS } from '../animations/presets';
import './ProjectMarquee.css';

interface MarqueeSlide {
  image: string;
  caption: string;
}

interface ProjectMarqueeProps {
  slides: MarqueeSlide[];
  projectTitle: string;
}

export function ProjectMarquee({ slides, projectTitle }: ProjectMarqueeProps) {
  const bp = useBreakpoint();
  const isMobile = bp === 'mobile';
  const slideWidth = isMobile ? 556 : 1073;
  const gap = 10;
  const loopDistance = slides.length * (slideWidth + gap);

  const [offset, setOffset] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const dragStartRef = useRef<{ x: number; startOffset: number } | null>(null);
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    let raf = 0;
    const speed = isHovered ? 40 : 140;
    const step = (time: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = time;
      const dt = Math.min((time - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = time;
      if (!isDragging) {
        setOffset((prev) => {
          let next = prev - speed * dt;
          if (next <= -loopDistance) next += loopDistance;
          if (next > 0) next -= loopDistance;
          return next;
        });
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [isHovered, isDragging, loopDistance]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, startOffset: offset };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursorPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    if (isDragging && dragStartRef.current) {
      const dx = e.clientX - dragStartRef.current.x;
      let next = dragStartRef.current.startOffset + dx;
      while (next <= -loopDistance) next += loopDistance;
      while (next > 0) next -= loopDistance;
      setOffset(next);
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const repeated = [...slides, ...slides, ...slides];

  return (
    <motion.div
      className={`intr-marquee-viewport ${isMobile ? 'is-mobile' : ''}`}
      initial={{ opacity: 0.001, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={TRANSITIONS.upNextCard}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsDragging(false);
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <ul
        className="intr-marquee-track"
        style={{
          transform: `translate3d(${offset}px, 0, 0)`,
          gap: `${gap}px`,
        }}
      >
        {repeated.map((slide, idx) => (
          <li
            key={`${idx}-${slide.image}`}
            className="intr-marquee-slide"
            style={{ width: `${slideWidth}px` }}
          >
            <div className="intr-marquee-media">
              <img
                src={slide.image}
                alt={`${projectTitle} view ${idx + 1}`}
                draggable={false}
                className="intr-marquee-img"
              />
            </div>
            <p className="intr-marquee-caption">{slide.caption}</p>
          </li>
        ))}
      </ul>

      {!isMobile && isHovered && (
        <div
          className="intr-drag-cursor"
          style={{
            left: `${cursorPos.x}px`,
            top: `${cursorPos.y}px`,
          }}
        >
          <span>&lt; Drag &gt;</span>
        </div>
      )}
    </motion.div>
  );
}
