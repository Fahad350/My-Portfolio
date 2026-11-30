import React from "react";

/**
 * Consistent section shell: anchors react-scroll (`name`), the
 * IntersectionObserver spy (`data-section`) and the page rhythm in one place.
 */
function Section({ id, children, className = "", wide = false }) {
  return (
    <section
      name={id}
      id={id.toLowerCase()}
      data-section={id}
      aria-label={id}
      className={`relative px-5 sm:px-8 md:px-16 lg:px-20 py-20 md:py-28 scroll-mt-24 ${className}`}
    >
      <div className={`mx-auto ${wide ? "max-w-screen-2xl" : "max-w-screen-xl"}`}>
        {children}
      </div>
    </section>
  );
}

export default Section;
