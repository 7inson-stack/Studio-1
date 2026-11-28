import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { TRANSITIONS } from '../animations/presets';
import './FeaturesSection.css';

interface FeatureInfoCardProps {
  title: string;
  number: string;
  description: string;
}

function FeatureInfoCard({ title, number, description }: FeatureInfoCardProps) {
  return (
    <motion.div
      className="intr-feature-card intr-feature-card--info"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={TRANSITIONS.cardFadeUpQ}
    >
      <div className="intr-feature-card-top">
        <p className="intr-feature-card-title">{title}</p>
        <p className="intr-feature-card-num">{number}</p>
      </div>
      <p className="intr-feature-card-desc">{description}</p>
    </motion.div>
  );
}

function FeaturePhotoCard({ src, alt }: { src: string; alt: string }) {
  return (
    <motion.div
      className="intr-feature-card intr-feature-card--photo"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={TRANSITIONS.cardFadeUpQ}
    >
      <img src={src} alt={alt} loading="lazy" className="intr-feature-card-img" />
    </motion.div>
  );
}

export function FeaturesSection() {
  const bp = useBreakpoint();
  const isMobile = bp === 'mobile';
  const isTablet = bp === 'tablet';
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: isMobile ? 0.12 : 0.35 });

  return (
    <section
      id="features"
      ref={sectionRef}
      data-framer-name="Features"
      className={`intr-features-sec ${isMobile ? 'is-mobile' : isTablet ? 'is-tablet' : ''}`}
    >
      <div className="intr-features-inner">
        <div className="intr-features-header">
          <div className="intr-features-tag-col">
            <h2 className="intr-section-tag-lg">(Features)</h2>
          </div>
          <div className="intr-features-intro-col">
            <motion.p
              className="intr-features-intro-text"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={TRANSITIONS.sectionLeadTarget}
            >
              From residential to commercial projects, we approach every space with a thoughtful balance of creativity, functionality, and attention to detail. We believe that great design is not only about aesthetics, but also about how a space makes you feel and how it works for your everyday life.
            </motion.p>
          </div>
        </div>

        {/* 4x2 checkerboard on Desktop/Tablet; clean stacked cards on Mobile */}
        <div className="intr-features-checkerboard">
          {/* Row 1 */}
          <div className="intr-features-row">
            <FeaturePhotoCard src="/assets/images/PgO5zFwWCjQyBOqwBbzaBPbJHKI.png" alt="Interior detail" />
            <FeatureInfoCard
              title="Approach"
              number="02"
              description="We believe great design starts with listening. Our process is collaborative, detail-oriented, and tailored to each client’s vision, lifestyle, and needs."
            />
            {!isMobile && <div className="intr-feature-card intr-feature-card--blank" aria-hidden="true" />}
            <FeaturePhotoCard src="/assets/images/FvYVxg0lmS4gE2s6AmbpRLGrzc.jpg" alt="Architectural composition" />
          </div>

          {/* Row 2 */}
          <div className="intr-features-row">
            <FeatureInfoCard
              title="Experience"
              number="01"
              description="With years of hands-on experience, we design interiors that combine aesthetic harmony with practical solutions, ensuring every space feels both elegant and livable."
            />
            {!isMobile && <div className="intr-feature-card intr-feature-card--blank" aria-hidden="true" />}
            <FeaturePhotoCard src="/assets/images/LP1mJoPGqV4S9KYprEtoyMtXC4.jpg" alt="Bespoke styling" />
            <FeatureInfoCard
              title="Quality"
              number="03"
              description="We carefully select materials, textures, and finishes to ensure long-lasting quality, comfort, and timeless appeal in every project we deliver."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
