import { memo } from 'react';
import { profileData } from '../../data';

/**
 * A quiet, text-only wordmark for the site header and footer.
 */
const Logo = memo(function Logo({ className = '' }) {
  return (
    <a
      href="/"
      className={`wordmark ${className}`}
      aria-label={`${profileData.name} — home`}
    >
      {profileData.name}
    </a>
  );
});

export default Logo;
