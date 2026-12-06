import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import { ThemeToggle } from '../ui';
import Logo from './Logo';

function NavbarBrand({ isHome }) {
  const [isHeroTitleVisible, setIsHeroTitleVisible] = useState(
    isHome && typeof IntersectionObserver !== 'undefined',
  );

  useEffect(() => {
    if (!isHome || typeof IntersectionObserver === 'undefined') return undefined;

    const header = document.querySelector('.site-header');
    const mainContent = document.querySelector('#main-content');
    let titleObserver;
    let contentObserver;

    const observeHeroTitle = () => {
      const heroTitle = document.querySelector('.hero-title');
      if (!heroTitle || titleObserver) return false;

      const headerHeight = Math.ceil(header?.getBoundingClientRect().height || 0);
      titleObserver = new IntersectionObserver(([entry]) => {
        setIsHeroTitleVisible(entry.isIntersecting);
      }, { rootMargin: `-${headerHeight * .99}px 0px 0px 0px` });
      titleObserver.observe(heroTitle);
      contentObserver?.disconnect();
      return true;
    };

    if (!observeHeroTitle() && mainContent) {
      contentObserver = new MutationObserver(observeHeroTitle);
      contentObserver.observe(mainContent, { childList: true, subtree: true });
    }

    return () => {
      titleObserver?.disconnect();
      contentObserver?.disconnect();
    };
  }, [isHome]);

  return (
    <Logo className={isHome && isHeroTitleVisible ? 'wordmark--hero-visible' : ''} />
  );
}

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'Experience', path: '/experience' },
    { name: 'Achievements', path: '/achievements' },
    { name: 'Contact', path: '/#contact' },
  ];

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <NavbarBrand key={pathname} isHome={pathname === '/'} />
        <div className="nav-links">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="nav-link"
              aria-current={pathname === item.path ? 'page' : undefined}
            >
              {item.name}
            </Link>
          ))}
        </div>
        <div className="nav-tools">
          <ThemeToggle />
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>
        {isMobileMenuOpen && (
          <div className="mobile-nav" id="mobile-navigation">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
