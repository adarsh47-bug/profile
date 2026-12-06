import { Link } from 'react-router-dom';
import { FaArrowRight, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import { Section, ImagePreviewSidebar } from '../ui';
import EntryImageButton from '../common/EntryImageButton';
import { experienceData } from '../../data';
import { useImagePreview } from '../../hooks/usePreview';
import { formatDateLong } from '../../utils/dateUtils';

const experiences = [...experienceData.experiences]
  .sort((a, b) => new Date(b.startDate) - new Date(a.startDate))
  .slice(0, 2);

export default function Experience() {
  const { previewData, isOpen, openPreview, closePreview } = useImagePreview();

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
      <Section id="experience" title="Experience" subtitle="Work and community roles that have shaped the way I build and collaborate.">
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
                  <h3>{experience.title}</h3>
                  <p className="timeline-meta">{experience.company}</p>
                  <p>{experience.description}</p>
                  {experience.highlights?.length > 0 && (
                    <ul className="detail-list">
                      {experience.highlights.slice(0, 3).map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                  )}
                  <p><button className="text-button" type="button" onClick={() => showExperience(experience)}>View role details <FiArrowUpRight aria-hidden="true" /></button></p>
                </div>
              </article>
            );
          })}
        </div>
        <p className="section-more"><Link className="editorial-link" to="/experience">Full experience <FaArrowRight aria-hidden="true" /></Link></p>
      </Section>
      <ImagePreviewSidebar isOpen={isOpen} onClose={closePreview} data={previewData} />
    </>
  );
}
