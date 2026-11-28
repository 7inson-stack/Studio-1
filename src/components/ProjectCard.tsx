import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { TRANSITIONS } from '../animations/presets';
import './ProjectCard.css';

interface ProjectCardProps {
  title: string;
  location: string;
  image: string;
  to: string;
  imageHeight?: number | string;
  titleSize?: number;
  locationSize?: number;
  className?: string;
}

export function ProjectCard({
  title,
  location,
  image,
  to,
  imageHeight = 402,
  titleSize = 16,
  locationSize = 15,
  className = '',
}: ProjectCardProps) {
  return (
    <motion.div
      className={`intr-project-card-wrap ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={TRANSITIONS.cardFadeUpQ}
    >
      <Link to={to} className="intr-project-card">
        <div
          className="intr-project-card__media"
          style={{
            height: typeof imageHeight === 'number' ? `${imageHeight}px` : imageHeight,
          }}
        >
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="intr-project-card__img"
          />
        </div>
        <div className="intr-project-card__meta">
          <span
            className="intr-project-card__title"
            style={{ fontSize: `${titleSize}px`, lineHeight: 1.2 }}
          >
            {title}
          </span>
          <span
            className="intr-project-card__location"
            style={{ fontSize: `${locationSize}px`, lineHeight: 1.2 }}
          >
            {location}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
