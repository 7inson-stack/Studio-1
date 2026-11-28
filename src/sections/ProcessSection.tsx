import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { TRANSITIONS } from '../animations/presets';
import './ProcessSection.css';

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discovery & Concept',
    description:
      'We listen before we sketch. We clarify your lifestyle, spatial needs, and aesthetic vision — then translate everything into a clear design concept that feels inevitable from the start.',
    image: '/assets/images/OY4JNuhNlmQbegc8wZxxrga4AKs.jpeg',
    alt: 'Discovery & Concept visual',
  },
  {
    num: '02',
    title: 'Design Development',
    description:
      'We develop the concept into coordinated layouts, material palettes, lighting plans, and bespoke furniture selections — resolving every detail before construction begins.',
    image: '/assets/images/5f1q3QRdC6ybzDKaq5txx5rhvU.jpeg',
    alt: 'Design Development visual',
  },
  {
    num: '03',
    title: 'Execution & Handover',
    description:
      'We manage contractors, review shop drawings, attend site visits, and ensure every finish is delivered exactly as designed — staying involved until the space is fully yours.',
    image: '/assets/images/5tVBW678tW2GiUq4Vf72y1kRBxk.jpeg',
    alt: 'Execution & Handover visual',
  },
];

export function ProcessSection() {
  const bp = useBreakpoint();
  const isMobile = bp === 'mobile';
  const isTablet = bp === 'tablet';
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: isMobile ? 0.12 : 0.35 });

  return (
    <section
      id="process"
      ref={sectionRef}
      data-framer-name="Process"
      className={`intr-process-sec ${isMobile ? 'is-mobile' : isTablet ? 'is-tablet' : ''}`}
    >
      <div className="intr-process-inner">
        <div className="intr-process-header">
          <div className="intr-process-tag-col">
            <h2 className="intr-process-tag">(Process)</h2>
          </div>
          <div className="intr-process-lead-col">
            <motion.p
              className="intr-process-lead-text"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={TRANSITIONS.sectionLeadTarget}
            >
              Our work follows a clear, structured process, allowing creativity to sit alongside precision and personal taste.
            </motion.p>
          </div>
        </div>

        <div className="intr-process-grid">
          {PROCESS_STEPS.map((step) => (
            <motion.div
              key={step.num}
              className="intr-process-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={TRANSITIONS.cardFadeUpQ}
            >
              <span className="intr-process-num">{step.num}</span>
              <div className="intr-process-copy">
                <h3 className="intr-process-title">{step.title}</h3>
                <p className="intr-process-desc">{step.description}</p>
              </div>
              <div className="intr-process-img-wrap">
                <img src={step.image} alt={step.alt} loading="lazy" className="intr-process-img" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
