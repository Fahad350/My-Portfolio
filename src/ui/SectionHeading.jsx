import React from "react";
import Reveal from "./Reveal";

function SectionHeading({ eyebrow, title, subtitle, align = "center" }) {
  const alignment =
    align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col ${alignment} gap-4 mb-12 md:mb-14`}>
      {eyebrow && (
        <Reveal direction="down" duration={0.5}>
          <span className="eyebrow">
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            {eyebrow}
          </span>
        </Reveal>
      )}

      <Reveal delay={0.08}>
        <h2 className="font-extrabold text-4xl md:text-5xl lg:text-6xl gradient-text leading-[1.1] pb-1">
          {title}
        </h2>
      </Reveal>

      {subtitle && (
        <Reveal delay={0.16}>
          <p className="t-muted max-w-2xl text-sm md:text-base leading-relaxed">
            {subtitle}
          </p>
        </Reveal>
      )}

      <Reveal delay={0.2} blur={false}>
        <span className="block h-px w-24 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent" />
      </Reveal>
    </div>
  );
}

export default SectionHeading;
