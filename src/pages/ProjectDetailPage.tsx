import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useParams } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { LineMaskSplit } from '../components/LineMaskSplit';
import { ProjectMarquee } from '../components/ProjectMarquee';
import { ProjectCard } from '../components/ProjectCard';
import { SmoothScroll } from '../components/SmoothScroll';
import { HeroSection } from '../sections/HeroSection';
import { NotFoundPage } from './NotFoundPage';
import { findProjectBySlug, getUpNextProjects, type ProjectItem } from '../data/cmsProjects';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { TRANSITIONS } from '../animations/presets';
import './ProjectDetailPage.css';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = findProjectBySlug(slug);

  if (!project) {
    return <NotFoundPage />;
  }

  return <ProjectDetailContent key={project.slug} project={project} />;
}

function ProjectDetailContent({ project }: { project: ProjectItem }) {
  const bp = useBreakpoint();
  const isMobile = bp === 'mobile';
  const isTablet = bp === 'tablet';

  const galleryRef = useRef<HTMLElement>(null);
  const { scrollYProgress: galleryProgress } = useScroll({
    target: galleryRef,
    offset: ['start end', 'end start'],
  });

  // Measured live scroll transforms from reference #views section
  const ySlot2 = useTransform(galleryProgress, [0, 1], isMobile ? [0, 0] : [-54, 56]);
  const ySlot3 = useTransform(galleryProgress, [0, 1], isMobile ? [0, 0] : [-33, 32]);
  const ySlot4 = useTransform(galleryProgress, [0, 1], isMobile ? [0, 0] : [-22, 25]);

  const marqueeSlides = project.carouselImages.map((image, idx) => ({
    image,
    caption: project.detailsCaptions[idx] || project.detailsCaptions[0],
  }));
  const upNext = getUpNextProjects(project.slug);

  return (
    <div className={`intr-detail-page ${isMobile ? 'is-mobile' : isTablet ? 'is-tablet' : ''}`}>
      <SmoothScroll intensity={10} />

      <main className="intr-detail-main">
        {/* 1. Hero Section — Identical layout to Homepage Hero, preserving project-specific background */}
        <HeroSection
          titleWords={project.title.split(' ')}
          subtitle={project.heroStatement}
          backgroundImage={project.heroImage}
          backgroundAlt={project.title}
          scrimBackground={project.heroScrim}
          bgDelay={0}
          titleStartDelay={0.1}
          subtitleStartDelay={0.3}
          enableScrollParallax={false}
        />

        {/* 2. Project Details */}
        <section className="intr-detail-info-sec" data-framer-name="Project details">
          <div className="intr-detail-info-inner">
            <motion.div
              className="intr-detail-meta-strip"
              initial={{ opacity: 0.001, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={TRANSITIONS.detailMetaEnter}
            >
              <div className="intr-detail-meta-col">
                <p className="intr-detail-meta-label">Client</p>
                <p className="intr-detail-meta-val">{project.client}</p>
              </div>
              <div className="intr-detail-meta-col">
                <p className="intr-detail-meta-label">Size</p>
                <p className="intr-detail-meta-val">{project.size}</p>
              </div>
              <div className="intr-detail-meta-col">
                <p className="intr-detail-meta-label">Location</p>
                <p className="intr-detail-meta-val">{project.location}</p>
              </div>
              <div className="intr-detail-meta-col">
                <p className="intr-detail-meta-label">Completed</p>
                <p className="intr-detail-meta-val">{project.completed}</p>
              </div>
            </motion.div>

            <div className="intr-detail-info-cols">
              <motion.div
                className="intr-detail-process-col"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={TRANSITIONS.detailSectionEnter}
              >
                <p className="intr-detail-process-heading">Process</p>
                {project.processSteps.map((step) => (
                  <p key={step} className="intr-detail-process-step">
                    {step}
                  </p>
                ))}
              </motion.div>

              <motion.div
                className="intr-detail-statement-col"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={TRANSITIONS.detailSectionEnter}
              >
                <LineMaskSplit
                  text={project.detailsStatementPrimary}
                  fontSize={25}
                  fontWeight={500}
                  blurInitial={13}
                  opacityInitial={0.3}
                  rotateInitial={14}
                  scaleInitial={1.02}
                  translateYInitial={100}
                  staggerAmount={0.2}
                  transition={TRANSITIONS.lineSplitPrimary}
                />
                <p className="intr-detail-body-copy">{project.detailsBody}</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 3. Horizontal Draggable Showcase Marquee */}
        <section className="intr-detail-marquee-sec" data-framer-name="Project cards">
          <ProjectMarquee slides={marqueeSlides} projectTitle={project.title} />
        </section>

        {/* 4. Secondary Editorial Quote & 3-Photo Spread */}
        <section className="intr-detail-spread-sec" data-framer-name="Details">
          <div className="intr-detail-spread-inner">
            <div className="intr-detail-quote-row">
              <div className="intr-detail-quote-box">
                <LineMaskSplit
                  text={project.detailsQuote}
                  fontSize={22}
                  fontWeight={500}
                  blurInitial={0}
                  opacityInitial={1}
                  rotateInitial={0}
                  scaleInitial={1}
                  translateYInitial={100}
                  staggerAmount={0.05}
                  transition={TRANSITIONS.lineSplitSecondary}
                />
              </div>
            </div>

            <div className="intr-detail-spread-photos">
              <div className="intr-detail-spread-top">
                <div className="intr-detail-spread-left">
                  <img src={project.detailsRowImages[0]} alt="" className="intr-detail-fit-img" />
                </div>
                <div className="intr-detail-spread-right">
                  <img src={project.detailsRowImages[1]} alt="" className="intr-detail-cover-img" />
                </div>
              </div>
              <div className="intr-detail-spread-wide">
                <img src={project.detailsRowImages[2]} alt="" className="intr-detail-fit-img" />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Selected Views Gallery with Multi-Rate Parallax */}
        <section id="views" ref={galleryRef} className="intr-detail-gallery-sec" data-framer-name="Project gallery">
          <div className="intr-detail-gallery-inner">
            <div className="intr-detail-gallery-header">
              <motion.p
                className="intr-detail-gallery-title"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: isMobile ? 0.2 : 0.5 }}
                transition={TRANSITIONS.detailSectionEnter}
              >
                Selected views
              </motion.p>
              <motion.p
                className="intr-detail-gallery-desc"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: isMobile ? 0.2 : 0.5 }}
                transition={TRANSITIONS.detailSectionEnter}
              >
                A collection of images documenting the completed interior, highlighting materiality, bespoke detailing, and the quality of the client-facing spaces.
              </motion.p>
            </div>

            <div className="intr-detail-gallery-grid">
              <div className="intr-detail-gallery-row-1">
                <div className="intr-detail-gallery-slot-1">
                  <img src={project.galleryImages[0]} alt="" className="intr-detail-parallax-img intr-detail-parallax-img--slot1" />
                </div>
                <div className="intr-detail-gallery-slot-2">
                  <motion.img
                    src={project.galleryImages[1]}
                    alt=""
                    style={{ y: ySlot2 }}
                    className="intr-detail-parallax-img"
                  />
                </div>
              </div>

              <div className="intr-detail-gallery-row-2">
                <div className="intr-detail-gallery-slot-3">
                  <motion.img
                    src={project.galleryImages[2]}
                    alt=""
                    style={{ y: ySlot3 }}
                    className="intr-detail-parallax-img"
                  />
                </div>
                <div className="intr-detail-gallery-slot-4">
                  <motion.img
                    src={project.galleryImages[3]}
                    alt=""
                    style={{ y: ySlot4 }}
                    className="intr-detail-parallax-img"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Up Next */}
        <section className="intr-detail-upnext-sec" data-framer-name="More projects">
          <div className="intr-detail-upnext-inner">
            <div className="intr-detail-upnext-header">
              <p className="intr-detail-upnext-title">Up Next</p>
              <motion.p
                className="intr-detail-upnext-desc"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: isMobile ? 0.2 : 0.5 }}
                transition={TRANSITIONS.detailSectionEnter}
              >
                More projects from our portfolio — each space a new story, a different client, a different vision brought to life.
              </motion.p>
            </div>

            <div className="intr-detail-upnext-grid">
              {upNext.map((item) => (
                <ProjectCard
                  key={item.slug}
                  title={item.title}
                  location={item.location}
                  image={item.thumbnailImage}
                  to={`/projects/${encodeURIComponent(item.slug)}`}
                  imageHeight={isMobile ? 303 : 426}
                  titleSize={20}
                  locationSize={20}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
