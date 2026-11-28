import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { TRANSITIONS } from '../animations/presets';
import './Footer.css';

function FacebookIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7.797 14.25" width="8" height="15" overflow="visible" aria-hidden="true">
      <path d="M 1.797 14.249 L 4.797 14.249 L 4.797 8.241 L 7.5 8.241 L 7.797 5.256 L 4.797 5.256 L 4.797 3.75 C 4.797 3.336 5.133 3 5.547 3 L 7.797 3 L 7.797 0 L 5.547 0 C 3.476 0 1.797 1.679 1.797 3.75 L 1.797 5.258 L 0.297 5.258 L 0 8.242 L 1.797 8.242 L 1.797 14.25 Z" fill="#ffffff" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14.166 14.167" width="14" height="14" overflow="visible" aria-hidden="true">
      <path d="M 4.108 0 L 10.058 0 C 12.326 0.002 14.164 1.84 14.166 4.108 L 14.166 10.058 C 14.166 11.148 13.734 12.193 12.963 12.963 C 12.193 13.734 11.148 14.167 10.058 14.167 L 4.108 14.167 C 1.84 14.165 0.001 12.326 0 10.058 L 0 4.108 C 0 1.839 1.839 0 4.108 0 Z M 3.966 1.417 C 2.558 1.417 1.416 2.559 1.416 3.967 L 1.416 10.2 C 1.416 11.61 2.556 12.75 3.966 12.75 L 10.2 12.75 C 11.608 12.75 12.75 11.608 12.75 10.2 L 12.75 3.967 C 12.75 2.557 11.61 1.417 10.2 1.417 Z M 10.802 2.479 C 11.291 2.479 11.687 2.875 11.687 3.364 C 11.687 3.853 11.291 4.249 10.802 4.249 C 10.313 4.249 9.917 3.853 9.917 3.364 C 9.917 2.875 10.313 2.479 10.802 2.479 Z M 7.083 3.543 C 8.362 3.521 9.554 4.192 10.2 5.296 C 10.846 6.401 10.846 7.768 10.2 8.873 C 9.554 9.977 8.362 10.648 7.083 10.626 C 5.15 10.594 3.601 9.017 3.601 7.085 C 3.601 5.152 5.15 3.575 7.083 3.543 Z M 7.083 4.959 C 5.909 4.959 4.958 5.91 4.958 7.084 C 4.958 8.258 5.909 9.209 7.083 9.209 C 8.257 9.209 9.208 8.258 9.208 7.084 C 9.208 5.91 8.257 4.959 7.083 4.959 Z" fill="#ffffff" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12.707 12.001" width="13" height="12" overflow="visible" aria-hidden="true">
      <path d="M 2.667 1.334 C 2.667 2.07 2.069 2.667 1.333 2.667 C 0.597 2.667 0 2.069 0 1.333 C 0 0.597 0.598 0 1.334 0 C 2.07 0 2.667 0.598 2.667 1.334 Z M 2.707 3.654 L 0.04 3.654 L 0.04 12.001 L 2.707 12.001 Z M 6.92 3.654 L 4.267 3.654 L 4.267 12.001 L 6.893 12.001 L 6.893 7.621 C 6.893 5.181 10.073 4.954 10.073 7.621 L 10.073 12.001 L 12.707 12.001 L 12.707 6.714 C 12.707 2.601 8 2.754 6.893 4.774 Z" fill="#ffffff" />
    </svg>
  );
}

interface FooterProps {
  variant?: 'XL' | 'L' | 'auto';
}

export function Footer({ variant = 'auto' }: FooterProps) {
  const bp = useBreakpoint();
  const isMobile = bp === 'mobile';
  const isTablet = bp === 'tablet';

  const brandBlock = (mobileLayout: boolean) => (
    <div className={mobileLayout ? 'intr-footer-brand-mobile' : 'intr-footer-brand'}>
      <h6 className={mobileLayout ? 'intr-footer-logo-mobile' : 'intr-footer-logo'}>intr ®</h6>
      <h6 className={mobileLayout ? 'intr-footer-desc-mobile' : 'intr-footer-desc'}>
        Don&apos;t miss out on the latest offers and spiritual journeys - subscribe now and embark on unforgettable experiences with us.
      </h6>
      <div className="intr-footer-socials">
        <a
          href="https://web.facebook.com/framerjs"
          target="_blank"
          rel="noopener noreferrer"
          className="intr-footer-social-btn intr-footer-social-btn--fb"
          aria-label="Facebook"
        >
          <FacebookIcon />
        </a>
        <a
          href="https://www.instagram.com/framer/?hl=en"
          target="_blank"
          rel="noopener noreferrer"
          className="intr-footer-social-btn intr-footer-social-btn--ig"
          aria-label="Instagram"
        >
          <InstagramIcon />
        </a>
        <a
          href="https://www.linkedin.com/company/framer/posts/?feedView=all"
          target="_blank"
          rel="noopener noreferrer"
          className="intr-footer-social-btn intr-footer-social-btn--li"
          aria-label="LinkedIn"
        >
          <LinkedInIcon />
        </a>
      </div>
    </div>
  );

  return (
    <motion.footer
      className={`intr-footer ${isMobile ? 'is-mobile' : isTablet ? 'is-tablet' : variant === 'XL' ? 'is-xl' : 'is-desktop'}`}
      initial={{ opacity: 0.001 }}
      animate={{ opacity: 1 }}
      transition={TRANSITIONS.footerEntrance}
    >
      <div className="intr-footer-inner">
        {isMobile && brandBlock(true)}

        <div className="intr-footer-columns">
          {!isMobile && brandBlock(false)}

          <div className="intr-footer-col intr-footer-col--links">
            <h6 className="intr-footer-col-title">Links</h6>
            <div className="intr-footer-col-list">
              <Link to="/" className="intr-footer-link">Home</Link>
              <Link to="/#about" className="intr-footer-link">Our Vision</Link>
              <Link to="/#services" className="intr-footer-link">What We Do</Link>
              <Link to="/#projects" className="intr-footer-link">Selected Works</Link>
              <Link to="/projects" className="intr-footer-link">Gallery</Link>
            </div>
          </div>

          <div className="intr-footer-col intr-footer-col--projects">
            <h6 className="intr-footer-col-title">Projects</h6>
            <Link to="/projects/maison-dor%C3%A9e" className="intr-footer-link">Maison Dorée</Link>
            <Link to="/projects/ciel-penthouse" className="intr-footer-link">Ciel Penthouse</Link>
            <Link to="/projects/dune-villa" className="intr-footer-link">Dune Villa</Link>
            <Link to="/projects/soft-harmony" className="intr-footer-link">Soft Harmony</Link>
            <Link to="/projects/private-residence" className="intr-footer-link">Private Residence</Link>
          </div>

          <div className="intr-footer-col intr-footer-col--contact">
            <h6 className="intr-footer-col-title">Contact</h6>
            <div className="intr-footer-col-list">
              <a href="tel:+97775557137" target="_blank" rel="noopener noreferrer" className="intr-footer-link">
                +97 77 555 71 37
              </a>
              <a href="mailto:hello@interior.studio" target="_blank" rel="noopener noreferrer" className="intr-footer-link">
                hello@interior.studio
              </a>
            </div>
          </div>
        </div>

        <div className="intr-footer-copyright-wrap">
          <p className="intr-footer-copyright">© 2026 - Intrstudio&nbsp;powered by Framer</p>
        </div>
      </div>
    </motion.footer>
  );
}
