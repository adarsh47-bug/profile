import { FaArrowRight, FaDownload } from 'react-icons/fa';
import { profileData } from '../../data';
import ProfileLinks from '../common/ProfileLinks';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="editorial-container hero-layout">
        <div className="hero-copy-column">
          <p className="hero-kicker">
            <span className="status-dot" aria-hidden="true" />
            {profileData.location} <span aria-hidden="true">·</span> Independent software developer
          </p>
          <h1 className="hero-title">{profileData.name}</h1>
          <p className="hero-role">{profileData.title}</p>
          <p className="hero-copy">
            I build useful web and mobile applications, and care about how thoughtful software can make everyday work a little easier. Lately, I’ve also been curious about applied AI and intelligent systems.
          </p>
          <div className="hero-actions">
            <a className="editorial-link" href="#projects">
              Selected work <FaArrowRight aria-hidden="true" />
            </a>
            <a className="editorial-link" href={profileData.resumeUrl} target="_blank" rel="noopener noreferrer">
              Resume <FaDownload aria-hidden="true" />
            </a>
          </div>
          <ProfileLinks className="social-links" variant="icons" />
        </div>
        <figure className="hero-portrait-wrap">
          <img className="hero-portrait" src={profileData.avatar} alt={`Portrait of ${profileData.name}`} />
          <figcaption className="portrait-caption">A little about what I make.</figcaption>
        </figure>
      </div>
    </section>
  );
}
