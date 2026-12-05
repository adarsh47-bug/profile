import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCalendar, FaExternalLinkAlt } from 'react-icons/fa';
import { Section, ImagePreviewSidebar } from '../ui';
import EntryImageButton from '../common/EntryImageButton';
import { achievementsData, activitiesData, certificationsData } from '../../data';
import { ACHIEVEMENT_TABS } from '../../constants';
import { useImagePreview } from '../../hooks/usePreview';
import { formatDateLong } from '../../utils/dateUtils';

const entriesByTab = {
  achievements: [...achievementsData.achievements].sort((a, b) => new Date(b.date) - new Date(a.date)),
  activities: [...activitiesData.activities].sort((a, b) => new Date(b.date) - new Date(a.date)),
  certifications: [...certificationsData.certifications].sort((a, b) => new Date(b.date) - new Date(a.date)),
};

export default function Achievements() {
  const [activeTab, setActiveTab] = useState('achievements');
  const { previewData, isOpen, openPreview, closePreview } = useImagePreview();
  const entries = entriesByTab[activeTab].slice(0, 4);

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
      <Section id="achievements" title="Achievements & activities" subtitle="Recognitions, activities, and certifications gathered along the way.">
        <div className="tab-list" aria-label="Filter recognitions">
          {ACHIEVEMENT_TABS.map((tab) => (
            <button
              key={tab.id}
              className="tab-button"
              type="button"
              aria-pressed={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="achievement-list">
          {entries.map((item) => {
            const previewImage = item.images?.[0] || item.image;
            const category = item.category || item.issuer;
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
                  {category && <p className="work-meta">{category}</p>}
                  <h3>{item.title}</h3>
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
        <p className="section-more"><Link className="editorial-link" to="/achievements">More recognitions and certificates <FaArrowRight aria-hidden="true" /></Link></p>
      </Section>
      <ImagePreviewSidebar isOpen={isOpen} onClose={closePreview} data={previewData} />
    </>
  );
}
