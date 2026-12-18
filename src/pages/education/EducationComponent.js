import React from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import EmberHero from "../../components/emberHero/EmberHero";
import TopButton from "../../components/topButton/TopButton";
import Educations from "../../containers/education/Educations";
import Certifications from "../../containers/certifications/Certifications";
import CompetitiveSites from "../../components/competitiveSites/CompetitiveSites";
import { competitiveSites, certifications } from "../../portfolio";
import ArrowNavigation from "../../components/arrowNavigation/ArrowNavigation";
import "./EducationComponent.css";

export default function Education(props) {
  return (
    <div className="page-shell">
      <Header theme={props.theme} />
      <main id="main-content" className="page-main">
        <EmberHero
          word="EDUCATION"
          eyebrow="Academic record & verified credentials"
          title="Degrees &"
          highlight="Credentials"
          description="BS Computer Science at FAST-NUCES Lahore (CGPA 3.65 · 5x Dean’s List) alongside hackathon awards and verified AI/ML certifications."
        >
          <CompetitiveSites logos={competitiveSites.competitiveSites} />
        </EmberHero>

        <div className="ember-section wrap">
          <Educations theme={props.theme} />
          {certifications.certifications.length > 0 && (
            <Certifications theme={props.theme} />
          )}
        </div>
      </main>
      <ArrowNavigation
        theme={props.theme}
        prevPage="/home"
        prevText="Home"
        nextPage="/experience"
        nextText="Experience"
      />
      <Footer theme={props.theme} />
      <TopButton theme={props.theme} />
    </div>
  );
}
