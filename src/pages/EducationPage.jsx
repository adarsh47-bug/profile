import { Link } from 'react-router-dom';
import { FaArrowLeft, FaCalendar, FaGraduationCap } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import { SEO } from '../components/common';
import EntryImageButton from '../components/common/EntryImageButton';
import { ImagePreviewSidebar } from '../components/ui';
import educationData from '../data/education.json';
import { useImagePreview } from '../hooks/usePreview';
import { formatDateLong } from '../utils/dateUtils';

export default function EducationPage() {
  const { previewData, isOpen, openPreview, closePreview } = useImagePreview();
  const educationItems = [...educationData.education].sort((a, b) => new Date(b.startDate || 0) - new Date(a.startDate || 0));

  const showEducation = (education) => openPreview({
    title: `${education.degree}${education.field ? ` in ${education.field}` : ''}`,
    description: education.description,
    images: education.images || [],
    metadata: [
      { label: 'Institution', value: education.institution, icon: FaGraduationCap },
      { label: 'Location', value: education.location },
      { label: 'Duration', value: `${formatDateLong(education.startDate)} – ${education.current ? 'Present' : formatDateLong(education.endDate)}`, icon: FaCalendar },
      ...(education.grade ? [{ label: 'Grade', value: education.grade }] : []),
    ],
    highlights: education.achievements || [],
  });

  return (
    <>
      <SEO title="Education" description="Academic background and qualifications of Adarsh Kadam." />
      <section className="page-wrap editorial-container">
        <header className="page-heading">
          <Link className="editorial-link quiet-back" to="/"><FaArrowLeft aria-hidden="true" /> Back to home</Link>
          <span className="section-index">Learning</span>
          <h1 className="page-title">Education</h1>
          <p className="page-intro">Academic history and the experiences around it.</p>
        </header>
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
                  <h2>{education.degree}{education.field ? ` in ${education.field}` : ''}</h2>
                  <p>{education.institution}</p>
                  <p className="education-meta">{education.description}</p>
                  {education.achievements?.length > 0 && (
                    <ul className="detail-list">
                      {education.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
                    </ul>
                  )}
                  <p><button className="text-button" type="button" onClick={() => showEducation(education)}>View record and photographs <FiArrowUpRight aria-hidden="true" /></button></p>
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
