import { createElement } from 'react';
import { FaEnvelope } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import { profileData } from '../../data';
import { getSocialLinks } from '../../constants';

export default function ProfileLinks({ className = 'social-links', variant = 'text' }) {
  const socialLinks = getSocialLinks(profileData.social);
  const classes = ['profile-links', `profile-links--${variant}`, className].filter(Boolean).join(' ');

  return (
    <nav className={classes} aria-label="Social profiles and email">
      {socialLinks.map(({ icon, href, label, platform }) => (
        <a
          key={platform}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="profile-link"
          aria-label={label}
          title={label}
        >
          {variant === 'icons'
            ? createElement(icon, { className: 'profile-link-platform-icon', 'aria-hidden': true })
            : <FiArrowUpRight className="profile-link-arrow" aria-hidden="true" />}
          {variant !== 'icons' && <span className="profile-link-label">{label.toLowerCase()}</span>}
        </a>
      ))}
      <a
        className="profile-link"
        href={`mailto:${profileData.email}`}
        aria-label="Email"
        title="Email"
      >
        {variant === 'icons'
          ? <FaEnvelope className="profile-link-platform-icon" aria-hidden="true" />
          : <FiArrowUpRight className="profile-link-arrow" aria-hidden="true" />}
        {variant !== 'icons' && <span className="profile-link-label">email</span>}
      </a>
    </nav>
  );
}
