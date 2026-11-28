import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { TRANSITIONS } from '../animations/presets';
import './Buttons.css';

export function MaterialArrowIcon({ color = 'currentColor' }: { color?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      focusable="false"
      viewBox="0 0 24 24"
      style={{
        userSelect: 'none',
        width: '100%',
        height: '100%',
        display: 'inline-block',
        fill: color,
        flexShrink: 0,
      }}
    >
      <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
    </svg>
  );
}

interface PrimaryButtonProps {
  label?: string;
  to?: string;
  variant?: 'light' | 'dark';
  onClick?: () => void;
  className?: string;
}

export function PrimaryButton({
  label = 'Get Started',
  to = '/#cta',
  variant = 'light',
  onClick,
  className = '',
}: PrimaryButtonProps) {
  const [hovered, setHovered] = useState(false);

  const inner = (
    <motion.div
      className={`intr-primary-btn intr-primary-btn--${variant} ${className}`}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      transition={TRANSITIONS.buttonMagneticSweep}
    >
      <span className="intr-primary-btn__text-pill">{label}</span>
      <span className="intr-primary-btn__arrow-pill">
        <motion.span
          className="intr-primary-btn__sheen"
          animate={{ scale: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }}
          transition={TRANSITIONS.buttonMagneticSweep}
        />
        <motion.span
          className="intr-primary-btn__icon-wrap"
          animate={{ rotate: hovered ? 0 : -45 }}
          transition={TRANSITIONS.buttonMagneticSweep}
        >
          <MaterialArrowIcon
            color={
              variant === 'light'
                ? 'rgb(0, 0, 0)'
                : hovered
                  ? 'rgb(0, 0, 0)'
                  : 'rgb(255, 255, 255)'
            }
          />
        </motion.span>
      </span>
    </motion.div>
  );

  if (to.startsWith('mailto:') || to.startsWith('tel:') || to.startsWith('http')) {
    return (
      <a href={to} onClick={onClick} className="intr-btn-link">
        {inner}
      </a>
    );
  }

  return (
    <Link to={to} onClick={onClick} className="intr-btn-link">
      {inner}
    </Link>
  );
}

interface SecondaryButtonProps {
  label?: string;
  to?: string;
  variant?: 'features-dark' | 'cta-light';
  onClick?: () => void;
  className?: string;
}

export function SecondaryButton({
  label = 'Talk to Us',
  to = '/#cta',
  variant = 'cta-light',
  onClick,
  className = '',
}: SecondaryButtonProps) {
  const [hovered, setHovered] = useState(false);

  const arrowColor =
    variant === 'cta-light'
      ? hovered
        ? '#ffffff'
        : 'rgb(44, 54, 71)'
      : hovered
        ? '#000000'
        : '#ffffff';

  const inner = (
    <motion.div
      className={`intr-secondary-btn intr-secondary-btn--${variant} ${className}`}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      transition={TRANSITIONS.buttonMagneticSweep}
    >
      <motion.div
        className="intr-secondary-btn__blob"
        animate={{
          width: hovered ? 263 : 20,
          height: hovered ? 263 : 20,
          bottom: hovered ? -96 : -20,
          left: hovered ? -35 : -20,
        }}
        transition={TRANSITIONS.buttonMagneticSweep}
      />
      <span className="intr-secondary-btn__label">{label}</span>
      <motion.span
        className="intr-secondary-btn__icon"
        animate={{ rotate: hovered ? 0 : -45 }}
        transition={TRANSITIONS.buttonMagneticSweep}
      >
        <MaterialArrowIcon color={arrowColor} />
      </motion.span>
    </motion.div>
  );

  return (
    <Link to={to} onClick={onClick} className="intr-btn-link">
      {inner}
    </Link>
  );
}

export function UnderlineLink({
  label = 'See all works',
  to = '/projects',
}: {
  label?: string;
  to?: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      to={to}
      className="intr-underline-link"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span>{label}</span>
      <motion.span
        className="intr-underline-link__bar"
        animate={{ scaleX: hovered ? 0 : 1, opacity: hovered ? 0 : 1 }}
        transition={TRANSITIONS.underlineCollapse}
      />
    </Link>
  );
}
