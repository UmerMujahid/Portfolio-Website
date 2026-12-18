import React, { useEffect, useState } from "react";
import { Redirect } from "react-router-dom";
import LogoLoader from "../../components/Loader/LoaderLogo";
import { greeting } from "../../portfolio";
import "./Splash.css";

export default function Splash({
  overlay = false,
  onComplete = null,
  animationKey = "splash",
}) {
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setExiting(false);
    setDone(false);

    const exitTimer = setTimeout(() => setExiting(true), 3400);
    const doneTimer = setTimeout(() => {
      if (onComplete) {
        onComplete();
      } else {
        setDone(true);
      }
    }, 3850);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [animationKey, onComplete]);

  const handleSkip = () => {
    if (onComplete) {
      onComplete();
    } else {
      setDone(true);
    }
  };

  if (done && !overlay) {
    return (
      <Redirect
        to={{
          pathname: "/home",
          state: { fromSplash: true },
        }}
      />
    );
  }

  return (
    <div
      className={`splash-screen ${overlay ? "is-overlay" : ""} ${
        exiting ? "is-exiting" : ""
      }`}
    >
      <div className="splash-matrix" aria-hidden="true" />
      <div className="splash-glow" aria-hidden="true" />

      <div className="splash-center">
        <LogoLoader animationKey={animationKey} />
        <p className="splash-role">{greeting.nickname}</p>
        <div className="splash-progress-track" aria-hidden="true">
          <div key={animationKey} className="splash-progress-bar" />
        </div>
      </div>

      <button type="button" className="splash-skip-btn" onClick={handleSkip}>
        Skip
      </button>
    </div>
  );
}
