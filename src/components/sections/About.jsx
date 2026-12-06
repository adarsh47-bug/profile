import { Section } from '../ui';
import { profileData, educationData } from '../../data';

export default function About() {
  const education = educationData.education[0];

  return (
    <Section id="about" title="A little about me" subtitle="A software engineer shaped by practical problems, small teams, and the people who use what we build.">
      <div className="about-layout">
        <div className="prose">
          <p>{profileData.bio.long}</p>
          <p>
            I enjoy moving between the details of implementation and the broader question of whether a product is genuinely useful. My work has ranged from student-facing mobile apps to tools used by public-service teams.
          </p>
          <a className="editorial-link" href="/#skills">A few things I work with <span aria-hidden="true">→</span></a>
        </div>
        <aside className="about-aside" aria-label="Profile details">
          <div className="detail-row">
            <span className="detail-label">Based in</span>
            <span className="detail-value">{profileData.location}</span>
          </div>
          {profileData.currentRole && (
            <div className="detail-row">
              <span className="detail-label">Current work</span>
              <span className="detail-value">{profileData.currentRole.title}</span>
            </div>
          )}
          {education && (
            <div className="detail-row">
              <span className="detail-label">Education</span>
              <span className="detail-value">{education.degree} in {education.field}, {education.institution}</span>
            </div>
          )}
          <div className="detail-row">
            <span className="detail-label">Languages</span>
            <span className="detail-value">{profileData.languages.join(' · ')}</span>
          </div>
        </aside>
      </div>
    </Section>
  );
}
