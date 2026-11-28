import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { SecondaryButton } from '../components/Buttons';
import { useBreakpoint } from '../hooks/useBreakpoint';
import './CtaSection.css';

export function CtaSection() {
  const bp = useBreakpoint();
  const isMobile = bp === 'mobile';
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  });

  // Measured live parallax: -420px at section entry -> 0px when settled at bottom
  const bgY = useTransform(scrollYProgress, [0, 1], [-420, 0]);

  return (
    <section
      id="cta"
      ref={sectionRef}
      data-framer-name="CTA"
      className={`intr-cta-sec ${isMobile ? 'is-mobile' : bp === 'tablet' ? 'is-tablet' : ''}`}
    >
      {/* Parallax Full-Bleed Background */}
      <motion.div className="intr-cta-bg-wrap" style={{ y: bgY }}>
        <img
          src="/assets/images/6dlfJJAoy46vQA9lnivcpY8T7fU.jpeg"
          alt="Warm architectural living room"
          className="intr-cta-bg-img"
        />
      </motion.div>
      <div className="intr-cta-overlay" />

      <div className="intr-cta-inner">
        {/* Top Row: Left Spacer + Right Glass Inset Card */}
        <div className="intr-cta-top-row">
          {!isMobile && <div className="intr-cta-spacer" />}

          <div className="intr-cta-glass-card">
            <div className="intr-cta-glass-copy">
              <div className="intr-cta-glass-lead">
                <p>Where comfort</p>
                <p>meets timeless elegance.</p>
              </div>
              <p className="intr-cta-glass-sub">Thoughtfully Designed Interiors</p>
            </div>
            <div className="intr-cta-glass-img-wrap">
              <img
                src={
                  isMobile
                    ? '/assets/images/ErRTI7Ar955KUcon6bF7v4K553M.png'
                    : '/assets/images/uTDjQu6AlwmV7ZVGWG56HemNOI.jpeg'
                }
                alt="Curated room vignette"
                className="intr-cta-glass-img"
              />
            </div>
          </div>
        </div>

        {/* Bottom Row: Headline + Talk to Us Button */}
        <div className="intr-cta-bottom">
          <div className="intr-cta-headline">
            <p>Want your interior to feel</p>
            <p>Refined and timeless?</p>
          </div>
          <SecondaryButton label="Talk to Us" to="/#cta" variant="cta-light" />
        </div>
      </div>
    </section>
  );
}
