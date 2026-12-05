import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaExternalLinkAlt, FaGithub, FaPlay } from 'react-icons/fa';
import { Section, ImagePreviewSidebar } from '../ui';
import EntryImageButton from '../common/EntryImageButton';
import { projectsData } from '../../data';
import { useImagePreview } from '../../hooks/usePreview';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const { previewData, isOpen, openPreview, closePreview } = useImagePreview();
  const visibleProjects = (activeFilter === 'All'
    ? projectsData.projects
    : projectsData.projects.filter((project) => project.category === activeFilter)).slice(0, 4);

  const showProject = (project) => {
    openPreview({
      title: project.title,
      description: project.longDescription || project.description,
      images: project.images?.length ? project.images : [project.image].filter(Boolean),
      metadata: [
        { label: 'Category', value: project.category },
        { label: 'Status', value: project.status },
      ],
      tags: project.techStack,
      highlights: project.highlights,
      links: [
        project.links?.github && { label: 'View code', url: project.links.github, icon: FaGithub },
        project.links?.live && { label: 'Live project', url: project.links.live, icon: FaExternalLinkAlt },
        project.links?.demo && { label: 'Watch demo', url: project.links.demo, icon: FaPlay },
      ].filter(Boolean),
    });
  };

  return (
    <>
      <Section id="projects" title="Projects" subtitle="A collection of web and mobile applications, built for practical needs and real people.">
        <div className="filter-list" aria-label="Filter projects">
          {projectsData.categories.map((category) => (
            <button
              key={category}
              type="button"
              className="filter-button"
              aria-pressed={activeFilter === category}
              onClick={() => setActiveFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="work-list">
          {visibleProjects.map((project, index) => {
            const previewImage = project.images?.[0] || project.image;
            return (
              <article className={`work-item ${previewImage ? 'has-image' : 'no-image'}`} key={project.id}>
                {previewImage && (
                  <EntryImageButton
                    src={previewImage}
                    alt={`${project.title} project`}
                    label={`Open details for ${project.title}`}
                    onClick={() => showProject(project)}
                  />
                )}
                <div className="work-copy">
                  <p className="work-meta">{String(index + 1).padStart(2, '0')} <span aria-hidden="true">/</span> {project.category} <span aria-hidden="true">·</span> {project.status}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="work-tech" aria-label="Technologies">
                    {project.techStack.slice(0, 5).map((technology) => <span key={technology}>{technology}</span>)}
                  </div>
                  <div className="work-links">
                    <button type="button" onClick={() => showProject(project)}>Project notes <FaArrowRight aria-hidden="true" /></button>
                    {project.links?.live && <a href={project.links.live} target="_blank" rel="noopener noreferrer">Visit project <FaExternalLinkAlt aria-hidden="true" /></a>}
                    {project.links?.github && <a href={project.links.github} target="_blank" rel="noopener noreferrer">Source code <FaGithub aria-hidden="true" /></a>}
                    {project.links?.demo && <a href={project.links.demo} target="_blank" rel="noopener noreferrer">Watch demo <FaPlay aria-hidden="true" /></a>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className="section-more">
          <Link className="editorial-link" to="/projects">Full project archive <FaArrowRight aria-hidden="true" /></Link>
        </p>
      </Section>
      <ImagePreviewSidebar isOpen={isOpen} onClose={closePreview} data={previewData} />
    </>
  );
}
