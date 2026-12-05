import { memo } from 'react';

const Section = memo(function Section({
  id,
  children,
  className = '',
  containerClass = '',
  title,
  subtitle,
  centered = true,
  ariaLabel,
  headingLevel = 'h2',
}) {
  const HeadingComponent = headingLevel;

  return (
    <section
      id={id}
      className={`section ${className}`}
      aria-label={ariaLabel}
      aria-labelledby={title ? `${id}-heading` : undefined}
    >
      <div className={`editorial-container ${containerClass}`}>
        {(title || subtitle) && (
          <div className={`section-heading ${centered ? '' : 'text-left'}`}>
            {id && <span className="section-index">{id.replaceAll('-', ' ')}</span>}
            {title && (
              <HeadingComponent
                id={`${id}-heading`}
                className="section-title"
              >
                {title}
              </HeadingComponent>
            )}
            {subtitle && (
              <p className="section-intro">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
});

export default Section;
