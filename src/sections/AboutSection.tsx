import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { PrimaryButton } from '../components/Buttons';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { TRANSITIONS } from '../animations/presets';
import './AboutSection.css';

const STATS = [
  { value: '8+', label: 'Years of Experience' },
  { value: '20+', label: 'Design Awards & Features' },
  { value: '95%', label: 'Client Satisfaction' },
];

export function AboutSection() {
  const bp = useBreakpoint();
  const isMobile = bp === 'mobile';
  const isTablet = bp === 'tablet';
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: isMobile ? 0.15 : 0.45 });

  const spacesChars = 'Spaces'.split('');
  const subtitleChars = 'that feel like home'.split('');

  return (
    <section
      id="about"
      ref={sectionRef}
      data-framer-name="About"
      className={`intr-about ${isMobile ? 'is-mobile' : isTablet ? 'is-tablet' : ''}`}
    >
      <div className="intr-about-inner">
        {/* Left Column */}
        <div className="intr-about-left">
          <div className="intr-about-heading-box">
            <h2 className="intr-about-spaces">
              {spacesChars.map((ch, idx) => (
                <motion.span
                  key={idx}
                  className="intr-about-char"
                  initial={{ opacity: 0.001, filter: 'blur(10px)', y: 20 }}
                  animate={inView ? { opacity: 1, filter: 'blur(0px)', y: 0 } : { opacity: 0.001, filter: 'blur(10px)', y: 20 }}
                  transition={{
                    ...TRANSITIONS.aboutCharReveal,
                    delay: 0.1 + idx * 0.05,
                  }}
                >
                  {ch}
                </motion.span>
              ))}
            </h2>
            <p className="intr-about-subline">
              {subtitleChars.map((ch, idx) => (
                <motion.span
                  key={idx}
                  className="intr-about-char"
                  initial={{ opacity: 0.001, filter: 'blur(10px)', y: 20 }}
                  animate={inView ? { opacity: 1, filter: 'blur(0px)', y: 0 } : { opacity: 0.001, filter: 'blur(10px)', y: 20 }}
                  transition={{
                    ...TRANSITIONS.aboutCharReveal,
                    delay: 0.1 + idx * 0.05,
                  }}
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </motion.span>
              ))}
            </p>
          </div>

          <motion.div
            className="intr-about-left-img-wrap"
            initial={isMobile ? { opacity: 0.001, y: 20 } : { opacity: 0.001, x: -152 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={TRANSITIONS.aboutPhotoSlide}
          >
            <img
              src="/assets/images/EwZ9ZbCKrWFNC0Bz2wvEpR7EvM.jpeg"
              alt="Interior living area"
              className="intr-about-left-img"
            />
          </motion.div>
        </div>

        {/* Right Column */}
        <div className="intr-about-right">
          <motion.div
            className="intr-about-copy-block"
            initial={{ opacity: 0.001, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={TRANSITIONS.aboutParagraph}
          >
            <p className="intr-about-paragraph">
              We are a passionate interior design studio dedicated to creating spaces that are both beautiful and functional. Our goal is to design interiors that reflect your personality, enhance your lifestyle, and stand the test of time.
            </p>
            <div className="intr-about-cta-wrap">
              <PrimaryButton label="Get Started" to="/#cta" variant="dark" />
            </div>
          </motion.div>

          <div className="intr-about-right-bottom">
            <motion.div
              className="intr-about-right-img-wrap"
              initial={isMobile ? { opacity: 0.001, y: 20 } : { opacity: 0.001, x: 152 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={TRANSITIONS.aboutPhotoSlide}
            >
              <img
                src="/assets/images/ZbkBUL3Ikhua9B833FXRD3iprL8.jpeg"
                alt="Curated room vignette"
                className="intr-about-right-img"
              />
            </motion.div>

            <motion.div
              className="intr-about-stats"
              initial={{ opacity: 0.001, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={TRANSITIONS.aboutStats}
            >
              {STATS.map((s) => (
                <div key={s.label} className="intr-about-stat-item">
                  <h3 className="intr-about-stat-num">{s.value}</h3>
                  <p className="intr-about-stat-label">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
