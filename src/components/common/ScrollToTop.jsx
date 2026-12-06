import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SCROLL_CONFIG } from '../../constants';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    let attempts = 0;
    let timer;

    const scrollToDestination = () => {
      if (!hash) {
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height
          || SCROLL_CONFIG.offsetNavbar;
        const targetPosition = window.scrollY + target.getBoundingClientRect().top - headerHeight;
        window.scrollTo({ top: Math.max(0, targetPosition), behavior: 'smooth' });
      } else if (attempts < 40) {
        attempts += 1;
        timer = setTimeout(scrollToDestination, 50);
      }
    };

    timer = setTimeout(scrollToDestination, 0);
    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}
