import { useState } from 'react';
import { motion } from 'motion/react';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { TRANSITIONS } from '../animations/presets';
import './ServicesSection.css';

interface ServiceItem {
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

const SERVICES: ServiceItem[] = [
  {
    title: 'Space Planning',
    subtitle: 'Every inch, intentionally placed',
    description:
      'Thoughtful layouts that balance flow, function, and comfort — designed to make every corner of your space feel natural and effortless.',
    image: '/assets/images/0Rd10AhVXIw7l64eAYJFztwKkbk.jpeg',
  },
  {
    title: 'Furniture & Styling',
    subtitle: 'Carefully curated furniture, lighting, and decorative elements',
    description:
      'Every piece chosen with purpose, every detail layered with intention — creating interiors that feel refined, cohesive, and unmistakably yours.',
    image: '/assets/images/OeB9PTx3LUfunkexUSDPCDUQkVc.jpeg',
  },
  {
    title: 'Residential Design',
    subtitle: 'Spaces that feel like home, only better',
    description:
      'Warm, personal, and timeless — we shape living environments that reflect who you are and how you truly want to live.',
    image: '/assets/images/NeBTk1L40gdcGS2PP31BD60COus.jpeg',
  },
  {
    title: 'Commercial Design',
    subtitle: 'Environments built to impress and perform',
    description:
      'Brand-driven spaces that merge visual identity with functionality — leaving a lasting impression on every client, guest, and employee who walks through the door.',
    image: '/assets/images/YQOirO1W18NP5Tp03ABfzb2yUg.jpeg',
  },
  {
    title: 'Interior Design',
    subtitle: 'Beauty and function, perfectly balanced',
    description:
      'From concept to finishing touch — a complete design approach that turns any space into something considered, cohesive, and quietly extraordinary.',
    image: '/assets/images/i2dPYoIeDNoT5t3LckT7laaBt8.jpeg',
  },
  {
    title: 'Project Supervision',
    subtitle: 'Your vision, delivered without compromise.',
    description:
      'Full on-site oversight from first draft to final detail — so every decision stays true to the design, and nothing is left to chance.',
    image: '/assets/images/YrnqSECnUxdu0VhEjXMfWKtyK3Y.jpeg',
  },
];

function Group17ArrowSvg({ color }: { color: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 25" width="25" height="25" aria-hidden="true">
      <path
        d="M 17.172 6.845 C 17.108 6.442 16.728 6.167 16.323 6.231 L 9.734 7.273 C 9.329 7.337 9.054 7.715 9.118 8.119 C 9.182 8.522 9.562 8.797 9.966 8.733 L 15.823 7.806 L 16.753 13.647 C 16.817 14.05 17.197 14.325 17.601 14.261 C 18.005 14.197 18.281 13.818 18.217 13.415 Z M 8.426 19.221 L 17.039 7.395 L 15.84 6.526 L 7.226 18.353 Z"
        fill={color}
      />
    </svg>
  );
}

export function ServicesSection() {
  const bp = useBreakpoint();
  const isMobile = bp === 'mobile';
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="services"
      data-framer-name="Services"
      className={`intr-services-sec ${isMobile ? 'is-mobile' : bp === 'tablet' ? 'is-tablet' : ''}`}
    >
      {/* Top Row: Thumbnail Image + Lead Statement */}
      <div className="intr-services-top">
        <motion.div
          className="intr-services-thumb-wrap"
          initial={{ opacity: 0, rotate: 5, x: 30, y: 30 }}
          whileInView={{ opacity: 1, rotate: 0, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={TRANSITIONS.servicesEnterImage}
        >
          <img
            src="/assets/images/GcMMGArejC4xPtQrplrUcf3xjK0.png"
            alt="Interior Design Material Sample"
            className="intr-services-thumb-img"
          />
        </motion.div>

        <div className="intr-services-lead-col">
          <p className="intr-services-lead-text">
            From residential to commercial projects, we approach every space with a thoughtful balance of creativity, functionality, and attention to detail. We believe that great design is not only about aesthetics, but also about how a space makes you feel and how it works for your everyday life.
          </p>
        </div>
      </div>

      {/* Bottom List: 6 Interactive Service Rows */}
      <motion.div
        className="intr-services-list-outer"
        initial={{ opacity: 0, rotate: -3, x: -20, y: 30 }}
        whileInView={{ opacity: 1, rotate: 0, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={TRANSITIONS.servicesEnterList}
      >
        <div className="intr-services-list">
          {SERVICES.map((item, idx) => {
            const isActive = isMobile || hoveredIdx === idx;
            return (
              <motion.div
                key={item.title}
                className={`intr-service-row ${isActive ? 'is-active' : ''}`}
                onMouseEnter={() => !isMobile && setHoveredIdx(idx)}
                onMouseLeave={() => !isMobile && setHoveredIdx(null)}
                onClick={() => !isMobile && setHoveredIdx(hoveredIdx === idx ? null : idx)}
                animate={
                  isMobile
                    ? undefined
                    : {
                        paddingLeft: isActive ? 28 : 0,
                        paddingRight: isActive ? 28 : 0,
                      }
                }
                transition={TRANSITIONS.serviceRowHover}
              >
                {/* Hover / Mobile Background Image */}
                <motion.div
                  className="intr-service-row-bg"
                  initial={false}
                  animate={{ opacity: isActive ? 1 : 0 }}
                  transition={TRANSITIONS.serviceRowHover}
                >
                  <img src={item.image} alt="" className="intr-service-row-bg-img" />
                  <div className="intr-service-row-bg-overlay" />
                </motion.div>

                {/* Text Content */}
                <div className="intr-service-row-content">
                  <div className="intr-service-row-left">
                    <h3 className="intr-service-title">{item.title}</h3>
                    <motion.p
                      className="intr-service-subtitle"
                      initial={{ opacity: 0.001 }}
                      whileInView={{ opacity: isMobile ? 0.74 : 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={TRANSITIONS.serviceRowTextAppear}
                    >
                      {item.subtitle}
                    </motion.p>
                  </div>

                  {!isMobile && (
                    <motion.p
                      className="intr-service-desc"
                      initial={{ opacity: 0.001 }}
                      animate={{ opacity: isActive ? 1 : 0.001 }}
                      transition={TRANSITIONS.serviceRowTextAppear}
                    >
                      {item.description}
                    </motion.p>
                  )}

                  {/* Circular Icon Button with Dual Diagonal Arrow Swap */}
                  <motion.div
                    className="intr-service-icon-btn"
                    animate={{
                      backgroundColor: isActive && !isMobile ? '#ffffff' : 'rgba(255, 255, 255, 0)',
                    }}
                    transition={TRANSITIONS.serviceRowHover}
                  >
                    <motion.div
                      className="intr-service-arrow intr-service-arrow--white"
                      animate={
                        isActive && !isMobile
                          ? { x: 25, y: -26, opacity: 0 }
                          : { x: 0, y: 0, opacity: 1 }
                      }
                      transition={TRANSITIONS.serviceRowHover}
                    >
                      <Group17ArrowSvg color="#ffffff" />
                    </motion.div>
                    <motion.div
                      className="intr-service-arrow intr-service-arrow--dark"
                      animate={
                        isActive && !isMobile
                          ? { x: 0, y: 0, opacity: 1 }
                          : { x: -25, y: 26, opacity: 0 }
                      }
                      transition={TRANSITIONS.serviceRowHover}
                    >
                      <Group17ArrowSvg color="#000000" />
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
