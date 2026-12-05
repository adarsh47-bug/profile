import { profileData } from '../../data';
import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Logo />
          <p className="footer-copy">© {currentYear} {profileData.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
