import React, { useCallback, useEffect, useRef, useState } from "react";
import Header from "../../components/header/Header";
import Greeting from "../../containers/greeting/Greeting";
import Skills from "../../containers/skills/Skills";
import HomeExperience from "../../containers/homeExperience/HomeExperience";
import HomeProjects from "../../containers/homeProjects/HomeProjects";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import Splash from "../splash/Splash";
import { settings } from "../../portfolio";

export default function Home(props) {
  const location = props.location || {};
  const fromSplash = Boolean(location.state && location.state.fromSplash);
  const targetHash = location.hash || "";
  const isSectionJump = targetHash === "#skills";
  const navKey = `${location.key || "home-initial"}:${targetHash}`;
  const handledKeyRef = useRef(null);

  const [showSignature, setShowSignature] = useState(
    settings.isSplash && !fromSplash && !isSectionJump
  );

  useEffect(() => {
    if (isSectionJump) {
      setShowSignature(false);
      handledKeyRef.current = navKey;
      const timer = setTimeout(() => {
        const el = document.getElementById("skills");
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 60);
      return () => clearTimeout(timer);
    }

    if (!settings.isSplash) {
      setShowSignature(false);
      return;
    }

    if (handledKeyRef.current === navKey) {
      return;
    }
    handledKeyRef.current = navKey;

    if (fromSplash) {
      setShowSignature(false);
      if (window.history && window.history.replaceState) {
        window.history.replaceState(
          null,
          "",
          window.location.pathname +
            window.location.search +
            window.location.hash
        );
      }
      return;
    }

    setShowSignature(true);
  }, [navKey, fromSplash, isSectionJump]);

  const handleComplete = useCallback(() => {
    setShowSignature(false);
  }, []);

  return (
    <div className="page-shell home-page-shell">
      {showSignature && (
        <Splash
          overlay={true}
          animationKey={navKey}
          onComplete={handleComplete}
        />
      )}
      <Header theme={props.theme} isHome={true} />
      <main id="main-content" className="page-main">
        <Greeting theme={props.theme} />
        <Skills theme={props.theme} />
        <HomeExperience />
        <HomeProjects />
      </main>
      <Footer theme={props.theme} />
      <TopButton theme={props.theme} />
    </div>
  );
}
