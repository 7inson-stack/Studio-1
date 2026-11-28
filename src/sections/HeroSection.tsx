import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { FloatingNav } from '../components/FloatingNav';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { TRANSITIONS } from '../animations/presets';
import './HeroSection.css';

export interface HeroSectionProps {
  titleWords?: string[];
  subtitle?: string;
  backgroundImage?: string;
  backgroundAlt?: string;
  scrimBackground?: string;
  bgDelay?: number;
  titleStartDelay?: number;
  subtitleStartDelay?: number;
  enableScrollParallax?: boolean;
  isStartupHero?: boolean;
}

const DEFAULT_TITLE_WORDS = ['intr', '®', 'Studio'];
const DEFAULT_SUBTITLE =
  'We create functional and elegant interior spaces tailored to your lifestyle, taste, and budget — from concept to execution.';
const DEFAULT_BG_IMAGE = '/assets/images/LwigL4itqvprPb30p9Q4UYle18.jpeg';

export function HeroSection({
  titleWords = DEFAULT_TITLE_WORDS,
  subtitle = DEFAULT_SUBTITLE,
  backgroundImage = DEFAULT_BG_IMAGE,
  backgroundAlt = 'intr Studio Interior',
  scrimBackground,
  bgDelay = 2.2,
  titleStartDelay = 2.1,
  subtitleStartDelay = 2.4,
  enableScrollParallax = true,
  isStartupHero = false,
}: HeroSectionProps) {
  const bp = useBreakpoint();
  const isMobile = bp === 'mobile';
  const heroRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  // Live measured: Hero translates +0.9 * scrollY on Desktop & Tablet, disabled on Mobile
  const heroParallaxY = useTransform(scrollY, (y) =>
    !enableScrollParallax || isMobile ? 0 : y * 0.9,
  );

  useEffect(() => {
    if (!isStartupHero || !heroRef.current) return;
    const root = heroRef.current;
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === 'attributes' && m.attributeName?.startsWith('data-darkreader') && m.target instanceof Element) {
          m.target.removeAttribute(m.attributeName);
        }
      }
    });
    observer.observe(root, { attributes: true, subtree: true });
    return () => observer.disconnect();
  }, [isStartupHero]);

  const subtitleWords = subtitle.split(' ');

  return (
    <motion.section
      ref={heroRef}
      id="hero"
      data-framer-name="Hero"
      className={`intr-hero ${isStartupHero ? 'is-startup' : ''} ${isMobile ? 'is-mobile' : bp === 'tablet' ? 'is-tablet' : ''}`}
      style={{ y: heroParallaxY }}
    >
      {/* Floating Nav inside Hero so Hero's +0.9*scrollY drives its exact -0.1*scrollY upward travel */}
      <div className={`intr-hero-nav-slot ${isMobile ? 'is-mobile' : bp === 'tablet' ? 'is-tablet' : ''}`}>
        <FloatingNav theme="dark" />
      </div>

      {/* Background Image with spring zoom entrance + 20s breathing loop */}
      <div className="intr-hero-bg-clip">
        <motion.div
          className="intr-hero-bg-entrance"
          initial={{ opacity: 0.8, scale: 1.15 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            ...TRANSITIONS.heroBgEntrance,
            delay: bgDelay,
          }}
        >
          <motion.img
            src={backgroundImage}
            alt={backgroundAlt}
            className="intr-hero-bg-img"
            animate={{ scale: [1, 1.07, 1] }}
            transition={TRANSITIONS.heroBgLoop}
          />
        </motion.div>
        <div
          className="intr-hero-scrim"
          style={scrimBackground ? { background: scrimBackground } : undefined}
        />
      </div>

      {/* Foreground Copy */}
      <div className="intr-hero-content">
        <div className="intr-hero-copy-col">
          <div className="intr-hero-text-stack">
            <motion.h1
              className="intr-hero-title"
              initial={{ y: 50, skewY: -10 }}
              animate={{ y: 0, skewY: 0 }}
              transition={TRANSITIONS.heroTitleContainer}
            >
              {titleWords.map((word, idx) => (
                <span key={idx}>
                  <motion.span
                    className="intr-hero-title-word"
                    initial={{ opacity: 0.001, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      ...TRANSITIONS.heroWordReveal,
                      delay: titleStartDelay + idx * 0.075,
                    }}
                  >
                    {word}
                  </motion.span>
                  {idx < titleWords.length - 1 ? ' ' : ''}
                </span>
              ))}
            </motion.h1>

            <p className="intr-hero-subtitle">
              {subtitleWords.map((word, idx) => (
                <span key={idx}>
                  <motion.span
                    className="intr-hero-subtitle-word"
                    initial={{ opacity: 0.001, filter: 'blur(10px)', y: 10 }}
                    animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                    transition={{
                      ...TRANSITIONS.heroWordReveal,
                      delay: subtitleStartDelay + idx * 0.05,
                    }}
                  >
                    {word}
                  </motion.span>
                  {idx < subtitleWords.length - 1 ? ' ' : ''}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
