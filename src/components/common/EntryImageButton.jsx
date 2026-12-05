import { FiArrowUpRight } from 'react-icons/fi';

export default function EntryImageButton({ src, alt, label, onClick }) {
  return (
    <button
      type="button"
      className="entry-image-button"
      onClick={onClick}
      aria-label={label}
    >
      <img className="entry-image" src={src} alt={alt} loading="lazy" />
      <span className="entry-image-action" aria-hidden="true">
        <FiArrowUpRight />
      </span>
    </button>
  );
}
