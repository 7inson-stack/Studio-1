import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { TRANSITIONS } from '../animations/presets';
import './PartnersSection.css';

interface PartnerStyleVariant {
  fontFamily: string;
  fontWeight: number;
  alignBottom: boolean;
}

const PARTNER_VARIANTS: PartnerStyleVariant[] = [
  { fontFamily: "'Instrument Serif', serif", fontWeight: 400, alignBottom: false },
  { fontFamily: "'Instrument Serif', serif", fontWeight: 400, alignBottom: true },
  { fontFamily: "'Koulen', sans-serif", fontWeight: 400, alignBottom: false },
  { fontFamily: "'Koulen', sans-serif", fontWeight: 400, alignBottom: true },
  { fontFamily: "'Orbitron', sans-serif", fontWeight: 700, alignBottom: false },
  { fontFamily: "'Orbitron', sans-serif", fontWeight: 700, alignBottom: true },
  { fontFamily: "'Quicksand', sans-serif", fontWeight: 500, alignBottom: false },
  { fontFamily: "'Quicksand', sans-serif", fontWeight: 500, alignBottom: true },
];

function LogoipsiumCard({ initialIndex, intervalMs }: { initialIndex: number; intervalMs: number }) {
  const [step, setStep] = useState(initialIndex);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % PARTNER_VARIANTS.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);

  const current = PARTNER_VARIANTS[step];

  return (
    <div className="intr-partner-card">
      <div className="intr-partner-clip">
        <motion.div
          className="intr-partner-track"
          animate={{ y: current.alignBottom ? -50 : 0 }}
          transition={TRANSITIONS.partnerCycle}
        >
          <p
            className="intr-partner-wordmark"
            style={{ fontFamily: current.fontFamily, fontWeight: current.fontWeight }}
          >
            Logoipsium
          </p>
          <p
            className="intr-partner-wordmark"
            style={{ fontFamily: current.fontFamily, fontWeight: current.fontWeight }}
          >
            Logoipsium
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export function PartnersSection() {
  const bp = useBreakpoint();
  const isMobile = bp === 'mobile';
  const isTablet = bp === 'tablet';
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: isMobile ? 0.12 : 0.35 });

  return (
    <section
      id="partners"
      ref={sectionRef}
      data-framer-name="Partners"
      className={`intr-partners-sec ${isMobile ? 'is-mobile' : isTablet ? 'is-tablet' : ''}`}
    >
      <div className="intr-partners-inner">
        <div className="intr-partners-header">
          <div className="intr-partners-tag-col">
            <h2 className="intr-partners-tag">(Partners)</h2>
          </div>
          <div className="intr-partners-lead-col">
            <motion.p
              className="intr-partners-lead-text"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={TRANSITIONS.sectionLeadTarget}
            >
              We partner with brands and studios who share our vision — building lasting relationships rooted in trust, quality, and mutual growth.
            </motion.p>
          </div>
        </div>

        {/* Checkerboard 4x2 grid matching reference */}
        <div className="intr-partners-grid">
          <div className="intr-partners-row">
            <LogoipsiumCard initialIndex={0} intervalMs={3000} />
            {!isMobile && <div className="intr-partner-blank" aria-hidden="true" />}
            <LogoipsiumCard initialIndex={2} intervalMs={3500} />
            {!isMobile && <div className="intr-partner-blank" aria-hidden="true" />}
          </div>
          <div className="intr-partners-row">
            {!isMobile && <div className="intr-partner-blank" aria-hidden="true" />}
            <LogoipsiumCard initialIndex={4} intervalMs={4000} />
            {!isMobile && <div className="intr-partner-blank" aria-hidden="true" />}
            <LogoipsiumCard initialIndex={6} intervalMs={4500} />
          </div>
        </div>
      </div>
    </section>
  );
}
