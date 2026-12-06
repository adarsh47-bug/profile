import { Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';

export default function NotFound() {
  return (
    <section className="page-wrap editorial-container">
      <header className="page-heading">
        <span className="section-index">A small detour</span>
        <h1 className="page-title">This page isn’t here.</h1>
        <p className="page-intro">The address may have changed, or the page may never have existed.</p>
        <p><Link className="editorial-link" to="/"><FaArrowLeft aria-hidden="true" /> Return home</Link></p>
      </header>
    </section>
  );
}
