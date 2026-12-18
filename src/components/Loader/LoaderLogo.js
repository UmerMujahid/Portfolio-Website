import React, { useEffect, useState } from "react";
import "./LoaderLogo.css";
import { greeting } from "../../portfolio.js";

export default function LogoLoader({ animationKey = "sig" }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    setReady(false);

    const start = () => {
      if (!active) return;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (active) setReady(true);
        });
      });
    };

    if (document.fonts && document.fonts.load) {
      Promise.race([
        document.fonts.load('72px "Agustina Regular"'),
        new Promise((resolve) => setTimeout(resolve, 450)),
      ]).then(start);
    } else {
      start();
    }

    return () => {
      active = false;
    };
  }, [animationKey]);

  return (
    <div
      key={animationKey}
      className={`signature-loader ${ready ? "is-drawing" : ""}`}
    >
      <div className="signature-stage">
        <svg
          className="signature-svg"
          viewBox="0 0 680 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={greeting.logo_name}
        >
          <text
            className="signature-ink-fill"
            x="50%"
            y="55%"
            dominantBaseline="middle"
            textAnchor="middle"
          >
            {greeting.logo_name}
          </text>
          <text
            className="signature-ink-stroke"
            x="50%"
            y="55%"
            dominantBaseline="middle"
            textAnchor="middle"
          >
            {greeting.logo_name}
          </text>
        </svg>
      </div>

      <svg
        className="signature-flourish-svg"
        viewBox="0 0 680 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          className="signature-underline"
          d="M 150 18 Q 340 4 530 14"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
