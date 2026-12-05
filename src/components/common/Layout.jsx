import Navbar from './Navbar';
import Footer from './Footer';
import SkipNavigation from './SkipNavigation';
import { ScrollToTopButton } from '../ui';

export default function Layout({ children }) {
  return (
    <div className="site-shell">
      <SkipNavigation />
      <Navbar />
      <main id="main-content" className="page-main focus:outline-none">
        {children}
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
