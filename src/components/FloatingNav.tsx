import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { PrimaryButton } from './Buttons';
import { TRANSITIONS } from '../animations/presets';
import './FloatingNav.css';

interface FloatingNavProps {
  theme?: 'dark' | 'light';
}

export function FloatingNav({ theme = 'dark' }: FloatingNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const bp = useBreakpoint();
  const location = useLocation();
  const isMobile = bp === 'mobile';
  const isLightMode = theme === 'light';

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  const handleToggle = () => setIsOpen((prev) => !prev);
  const handleClose = () => setIsOpen(false);

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/#about' },
    { label: 'Work', to: '/#projects' },
    { label: 'Services', to: '/#services' },
  ];

  // Mobile Home has links above bar (or below on projects page), Desktop open has links above bar (or below on projects page)
  const linksAtTop = !isLightMode && isOpen;

  const brandColor = isLightMode ? '#000000' : '#ffffff';
  const barBgColor = isOpen ? '#ffffff' : 'rgba(0, 0, 0, 0)';
  const pillRadius = isOpen ? 17 : 106;

  return (
    <div
      className={`intr-nav-wrapper ${isMobile ? 'is-mobile' : ''} ${isLightMode ? 'is-light' : ''} ${isOpen ? 'is-open' : ''}`}
    >
      <motion.div
        className="intr-nav-root"
        layout
        transition={TRANSITIONS.navMorph}
      >
        {/* External Left Logo on Desktop / Tablet */}
        {!isMobile && (
          <Link to="/" className="intr-nav-brand-external" style={{ color: brandColor }}>
            <span> intr ®</span>
          </Link>
        )}

        {/* Main Frosted Pill / Open White Card */}
        <motion.div
          layout
          className="intr-nav-card"
          animate={{
            backgroundColor: barBgColor,
            borderRadius: pillRadius,
            width: isOpen ? (isMobile ? 350 : 361) : isMobile ? 343 : 437,
            height: isOpen ? (isMobile ? 315 : 335) : isMobile ? 53 : 57,
          }}
          transition={TRANSITIONS.navMorph}
          style={{
            padding: isOpen && isLightMode ? (isMobile ? '12px 6px 6px 6px' : '10px 6px 6px 6px') : 6,
          }}
        >
          {/* Edge glass highlight masks */}
          <motion.div
            className="intr-nav-border-left"
            animate={{ opacity: isOpen ? 0.65 : 1 }}
            transition={TRANSITIONS.navMorph}
          />
          <motion.div
            className="intr-nav-border-right"
            animate={{ opacity: isOpen ? 0.65 : 1 }}
            transition={TRANSITIONS.navMorph}
          />
          <motion.div
            className="intr-nav-fill"
            animate={{ opacity: isOpen ? 0.65 : 1 }}
            transition={TRANSITIONS.navMorph}
          />

          {/* Nav Menu Links when Open */}
          {isOpen && linksAtTop && (
            <motion.nav
              className="intr-nav-links"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              aria-label="Primary Navigation"
            >
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="intr-nav-link-item"
                  onClick={handleClose}
                >
                  {item.label}
                </Link>
              ))}
            </motion.nav>
          )}

          {/* Control Bar (Hamburger/Close + Mobile Logo or Get Started Button) */}
          <div className="intr-nav-bar">
            <div className="intr-nav-bar-left">
              <button
                type="button"
                className={`intr-menu-btn ${isOpen ? 'is-open' : ''}`}
                onClick={handleToggle}
                aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isOpen}
              >
                <motion.span
                  className="intr-menu-line intr-menu-line--top"
                  animate={{
                    y: isOpen ? 4 : 0,
                    rotate: isOpen ? 45 : 0,
                    backgroundColor: isOpen || isLightMode ? '#000000' : '#ffffff',
                  }}
                  transition={TRANSITIONS.menuBars}
                />
                <motion.span
                  className="intr-menu-line intr-menu-line--bottom"
                  animate={{
                    y: isOpen ? -4 : 0,
                    rotate: isOpen ? -45 : 0,
                    backgroundColor: isOpen || isLightMode ? '#000000' : '#ffffff',
                  }}
                  transition={TRANSITIONS.menuBars}
                />
              </button>

              {isMobile && !isOpen && (
                <Link to="/" className="intr-nav-brand-mobile" style={{ color: brandColor }}>
                  <span> intr ®</span>
                </Link>
              )}
            </div>

            {(!isMobile || isOpen) && (
              <div className="intr-nav-cta-slot">
                <PrimaryButton
                  label="Get Started"
                  to="/#cta"
                  variant={isOpen || isLightMode ? 'dark' : 'light'}
                  onClick={handleClose}
                />
              </div>
            )}
          </div>

          {isOpen && !linksAtTop && (
            <motion.nav
              className="intr-nav-links"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              aria-label="Primary Navigation"
            >
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="intr-nav-link-item"
                  onClick={handleClose}
                >
                  {item.label}
                </Link>
              ))}
            </motion.nav>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
