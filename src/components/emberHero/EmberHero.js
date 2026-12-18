import React from "react";
import "./EmberHero.css";

// Clean Ember stage header:
// Outlined condensed display wordmark + warm studio backlight + subtle engineering dot-matrix.
export default function EmberHero({
  word,
  eyebrow,
  title,
  highlight,
  description,
  children = null,
}) {
  return (
    <section className="ember-stage">
      <div className="ember-stage-matrix" aria-hidden="true" />
      <div className="ember-stage-glow" aria-hidden="true" />

      <div className="ember-stage-word" aria-hidden="true">
        {word}
      </div>

      <div className="ember-stage-content wrap">
        <div className="ember-stage-copy">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1 className="ember-stage-title">
            {title} {highlight && <span className="hl">{highlight}</span>}
          </h1>
          {description && <p className="ember-stage-desc">{description}</p>}
        </div>
        {children && <div className="ember-stage-extra">{children}</div>}
      </div>
    </section>
  );
}
