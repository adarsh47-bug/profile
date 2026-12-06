import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight, FaCalendar, FaExternalLinkAlt } from 'react-icons/fa';
import { SEO } from '../components/common';
import EntryImageButton from '../components/common/EntryImageButton';
import { ImagePreviewSidebar } from '../components/ui';
import { ACHIEVEMENT_TABS } from '../constants';
import achievementsData from '../data/achievements.json';
import activitiesData from '../data/activities.json';
import certificationsData from '../data/certifications.json';
import { useImagePreview } from '../hooks/usePreview';
import { formatDateLong } from '../utils/dateUtils';

export default function AchievementsPage() {
  const [activeTab, setActiveTab] = useState('achievements');
  const { previewData, isOpen, openPreview, closePreview } = useImagePreview();
  const entries = {
    achievements: [...achievementsData.achievements].sort((a, b) => new Date(b.date) - new Date(a.date)),
    activities: [...activitiesData.activities].sort((a, b) => new Date(b.date) - new Date(a.date)),
    certifications: [...certificationsData.certifications].sort((a, b) => new Date(b.date) - new Date(a.date)),
  }[activeTab];

  const showDetails = (item) => openPreview({
    title: item.title,
    description: item.description,
    images: item.images?.length ? item.images : [item.image].filter(Boolean),
    metadata: [
      { label: item.issuer ? 'Issuer' : 'Category', value: item.issuer || item.category },
      { label: 'Date', value: formatDateLong(item.date), icon: FaCalendar },
    ],
    links: (item.credentialUrl || item.link)
      ? [{ label: 'Open related link', url: item.credentialUrl || item.link, icon: FaExternalLinkAlt }]
      : [],
  });

  return (
    <>
      <SEO title="Achievements" description="Achievements, activities, and certifications of Adarsh Kadam." />
      <section className="page-wrap editorial-container">
        <header className="page-heading">
          <Link className="editorial-link quiet-back" to="/"><FaArrowLeft aria-hidden="true" /> Back to home</Link>
          <span className="section-index">Collected milestones</span>
          <h1 className="page-title">Achievements &amp; activities</h1>
          <p className="page-intro">Recognitions, community work, and certificates gathered along the way.</p>
        </header>
        <div className="tab-list" aria-label="Filter recognitions">
          {ACHIEVEMENT_TABS.map((tab) => (
            <button key={tab.id} className="tab-button" type="button" aria-pressed={activeTab === tab.id} onClick={() => setActiveTab(tab.id)}>
              {tab.label}
            </button>
          ))}
        </div>
        <div className="achievement-list">
          {entries.map((item) => {
            const previewImage = item.images?.[0] || item.image;
            return (
              <article className={`achievement-item ${previewImage ? 'has-image' : 'no-image'}`} key={item.id}>
                <span className="date-label">{formatDateLong(item.date)}</span>
                {previewImage && (
                  <EntryImageButton
                    src={previewImage}
                    alt={`${item.title} photograph`}
                    label={`Open details for ${item.title}`}
                    onClick={() => showDetails(item)}
                  />
                )}
                <div className="achievement-copy">
                  <p className="work-meta">{item.category || item.issuer}</p>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                  <p>
                    <button className="text-button" type="button" onClick={() => showDetails(item)}>
                      View details <FaArrowRight aria-hidden="true" />
                    </button>
                  </p>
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
