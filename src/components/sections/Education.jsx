import { Link } from 'react-router-dom';
import { FaArrowRight, FaCalendar, FaGraduationCap } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import { Section, ImagePreviewSidebar } from '../ui';
import EntryImageButton from '../common/EntryImageButton';
import educationData from '../../data/education.json';
import { useImagePreview } from '../../hooks/usePreview';
import { formatDateLong } from '../../utils/dateUtils';

const educationItems = [...educationData.education]
  .sort((a, b) => new Date(b.startDate || 0) - new Date(a.startDate || 0))
  .slice(0, 4);

export default function Education() {
  const { previewData, isOpen, openPreview, closePreview } = useImagePreview();

  const showEducation = (education) => openPreview({
    title: `${education.degree}${education.field ? ` in ${education.field}` : ''}`,
    description: education.description,
    images: education.images || [],
    metadata: [
      { label: 'Institution', value: education.institution, icon: FaGraduationCap },
      { label: 'Location', value: education.location },
      { label: 'Duration', value: `${formatDateLong(education.startDate)} – ${education.current ? 'Present' : formatDateLong(education.endDate)}`, icon: FaCalendar },
    ],
    highlights: education.achievements || [],
  });

  return (
    <>
      <Section id="education" title="Education" subtitle="An academic foundation in information technology and software development.">
        <div className="education-list">
          {educationItems.map((education) => {
            const previewImage = education.images?.[0];
            return (
              <article className={`education-item ${previewImage ? 'has-image' : 'no-image'}`} key={education.id}>
                <div className="date-label">
                  {formatDateLong(education.startDate)}<br />
                  {education.current ? 'Present' : formatDateLong(education.endDate)}
                </div>
                {previewImage && (
                  <EntryImageButton
                    src={previewImage}
                    alt={`${education.degree} at ${education.institution}`}
                    label={`Open details for ${education.degree} at ${education.institution}`}
                    onClick={() => showEducation(education)}
                  />
                )}
                <div className="education-copy">
                  <p className="education-meta">{education.location}</p>
                  <h3>{education.degree}{education.field ? ` in ${education.field}` : ''}</h3>
                  <p>{education.institution}</p>
                  <p className="education-meta">{education.description}</p>
                  <p><button className="text-button" type="button" onClick={() => showEducation(education)}>View education details <FiArrowUpRight aria-hidden="true" /></button></p>
                </div>
              </article>
            );
          })}
        </div>
        <p className="section-more"><Link className="editorial-link" to="/education">Academic history <FaArrowRight aria-hidden="true" /></Link></p>
      </Section>
      <ImagePreviewSidebar isOpen={isOpen} onClose={closePreview} data={previewData} />
    </>
  );
}
