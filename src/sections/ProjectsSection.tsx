import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { ProjectCard } from '../components/ProjectCard';
import { UnderlineLink } from '../components/Buttons';
import { CMS_PROJECTS, HOME_SELECTED_SLUGS } from '../data/cmsProjects';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { TRANSITIONS } from '../animations/presets';
import './ProjectsSection.css';

export function ProjectsSection() {
  const bp = useBreakpoint();
  const isMobile = bp === 'mobile';
  const isTablet = bp === 'tablet';
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: isMobile ? 0.12 : 0.35 });

  const selected = HOME_SELECTED_SLUGS.map((slug) =>
    CMS_PROJECTS.find((p) => p.slug === slug)!
  );

  const [first, second, third, fourth] = selected;

  return (
    <section
      id="projects"
      ref={sectionRef}
      data-framer-name="Projects"
      className={`intr-projects-sec ${isMobile ? 'is-mobile' : isTablet ? 'is-tablet' : ''}`}
    >
      <div className="intr-projects-sec-inner">
        <div className="intr-projects-header">
          <h2 className="intr-section-tag-sm">(Selected Work)</h2>
          <div className="intr-projects-header-right">
            <motion.p
              className="intr-section-lead"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={TRANSITIONS.sectionLeadTarget}
            >
              A curated collection of interior spaces, thoughtfully designed to balance comfort, simplicity, and timeless elegance.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={TRANSITIONS.sectionLeadTarget}
            >
              <UnderlineLink label="See all works" to="/projects" />
            </motion.div>
          </div>
        </div>

        <div className="intr-projects-mosaic">
          {/* Top Row: Large Primary Card + Offset Right Card */}
          <div className="intr-projects-row-top">
            <div className="intr-projects-card-col-1">
              <ProjectCard
                title={first.title}
                location={first.location}
                image={first.thumbnailImage}
                to={`/projects/${encodeURIComponent(first.slug)}`}
                imageHeight={isMobile ? 430 : isTablet ? 405 : 599}
                titleSize={isMobile ? 16 : 20}
                locationSize={isMobile ? 15 : 20}
              />
            </div>

            <div className="intr-projects-card-col-2">
              <ProjectCard
                title={second.title}
                location={second.location}
                image={second.thumbnailImage}
                to={`/projects/${encodeURIComponent(second.slug)}`}
                imageHeight={isMobile ? 430 : isTablet ? 247 : 441}
                titleSize={16}
                locationSize={15}
              />
            </div>
          </div>

          {/* Bottom Row: Centered Twin Pair */}
          <div className="intr-projects-row-bottom">
            <div className="intr-projects-card-pair">
              <ProjectCard
                title={third.title}
                location={third.location}
                image={third.thumbnailImage}
                to={`/projects/${encodeURIComponent(third.slug)}`}
                imageHeight={isMobile ? 430 : isTablet ? 347 : 411}
                titleSize={16}
                locationSize={15}
              />
            </div>

            <div className="intr-projects-card-pair">
              <ProjectCard
                title={fourth.title}
                location={fourth.location}
                image={fourth.thumbnailImage}
                to={`/projects/${encodeURIComponent(fourth.slug)}`}
                imageHeight={isMobile ? 430 : isTablet ? 347 : 411}
                titleSize={16}
                locationSize={15}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
