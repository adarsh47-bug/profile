import { Link } from 'react-router-dom';
import { FaArrowLeft, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import { SEO } from '../components/common';
import EntryImageButton from '../components/common/EntryImageButton';
import { ImagePreviewSidebar } from '../components/ui';
import experienceData from '../data/experience.json';
import { useImagePreview } from '../hooks/usePreview';
import { formatDateLong } from '../utils/dateUtils';

export default function ExperiencePage() {
  const { previewData, isOpen, openPreview, closePreview } = useImagePreview();
  const experiences = [...experienceData.experiences].sort((a, b) => new Date(b.startDate) - new Date(a.startDate));

  const showExperience = (experience) => openPreview({
    title: `${experience.title} at ${experience.company}`,
    description: experience.description,
    images: experience.images || [],
    metadata: [
      { label: 'Location', value: experience.location, icon: FaMapMarkerAlt },
      { label: 'Type', value: experience.type },
      { label: 'Period', value: `${formatDateLong(experience.startDate)} – ${experience.endDate ? formatDateLong(experience.endDate) : 'Present'}`, icon: FaCalendar },
    ],
    tags: experience.technologies || [],
    highlights: experience.responsibilities || experience.highlights || [],
  });

  return (
    <>
      <SEO title="Experience" description="Professional and community experience of Adarsh Kadam." />
      <section className="page-wrap editorial-container">
        <header className="page-heading">
          <Link className="editorial-link quiet-back" to="/"><FaArrowLeft aria-hidden="true" /> Back to home</Link>
          <span className="section-index">The working years</span>
          <h1 className="page-title">Experience</h1>
          <p className="page-intro">Professional work and community leadership, with a closer look at the projects and responsibilities.</p>
        </header>
        <div className="timeline-list">
          {experiences.map((experience) => {
            const previewImage = experience.images?.[0];
            return (
              <article className={`timeline-item ${previewImage ? 'has-image' : 'no-image'}`} key={experience.id}>
                <div className="date-label">
                  {formatDateLong(experience.startDate)}<br />
                  {experience.endDate ? formatDateLong(experience.endDate) : 'Present'}
                </div>
                {previewImage && (
                  <EntryImageButton
                    src={previewImage}
                    alt={`${experience.title} at ${experience.company}`}
                    label={`Open details for ${experience.title} at ${experience.company}`}
                    onClick={() => showExperience(experience)}
                  />
                )}
                <div className="timeline-copy">
                  <p className="timeline-meta">{experience.type} <span aria-hidden="true">·</span> {experience.location}</p>
                  <h2>{experience.title}</h2>
                  <p className="timeline-meta">{experience.company}</p>
                  <p>{experience.description}</p>
                  {experience.responsibilities?.length > 0 && (
                    <ul className="detail-list">
                      {experience.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
                    </ul>
                  )}
                  <p><button className="text-button" type="button" onClick={() => showExperience(experience)}>Photographs and role notes <FiArrowUpRight aria-hidden="true" /></button></p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <ImagePreviewSidebar isOpen={isOpen} onClose={closePreview} data={previewData} />
    </>
  );
}
