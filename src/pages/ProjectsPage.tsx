import { FloatingNav } from '../components/FloatingNav';
import { Footer } from '../components/Footer';
import { ProjectCard } from '../components/ProjectCard';
import { CMS_PROJECTS } from '../data/cmsProjects';
import { useBreakpoint } from '../hooks/useBreakpoint';
import './ProjectsPage.css';

export function ProjectsPage() {
  const bp = useBreakpoint();
  const isMobile = bp === 'mobile';
  const [featured, ...gridProjects] = CMS_PROJECTS;

  return (
    <div className="intr-projects-page">
      <div className={`intr-subpage-nav ${isMobile ? 'is-mobile' : ''}`}>
        <FloatingNav theme="light" />
      </div>

      <section className={`intr-projects-gallery-section ${isMobile ? 'is-mobile' : bp === 'tablet' ? 'is-tablet' : ''}`}>
        <div className="intr-projects-featured-wrap">
          <ProjectCard
            title={featured.title}
            location={featured.location}
            image={featured.thumbnailImage}
            to={`/projects/${encodeURIComponent(featured.slug)}`}
            imageHeight={isMobile ? 303 : bp === 'tablet' ? 430 : 599}
            titleSize={16}
            locationSize={15}
          />
        </div>

        <div className="intr-projects-grid-wrap">
          {gridProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              title={project.title}
              location={project.location}
              image={project.thumbnailImage}
              to={`/projects/${encodeURIComponent(project.slug)}`}
              imageHeight={isMobile ? 303 : bp === 'tablet' ? 320 : 402}
              titleSize={16}
              locationSize={15}
            />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
