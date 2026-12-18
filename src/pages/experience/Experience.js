import React from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import EmberHero from "../../components/emberHero/EmberHero";
import TopButton from "../../components/topButton/TopButton";
import ExperienceAccordion from "../../containers/experienceAccordion/ExperienceAccordion.js";
import ArrowNavigation from "../../components/arrowNavigation/ArrowNavigation";
import Button from "../../components/button/Button";
import "./Experience.css";
import { experience } from "../../portfolio.js";

export default function Experience(props) {
  return (
    <div className="page-shell">
      <Header theme={props.theme} />
      <main id="main-content" className="page-main">
        <EmberHero
          word="EXPERIENCE"
          eyebrow={experience.subtitle}
          title="Work &"
          highlight="Experience"
          description={experience.description}
        >
          <Button
            text="View Resume"
            href="/resume"
            variant="primary"
            icon={<span aria-hidden="true">↗</span>}
          />
        </EmberHero>

        <section className="ember-section wrap">
          <ExperienceAccordion sections={experience.sections} />
        </section>
      </main>
      <ArrowNavigation
        theme={props.theme}
        prevPage="/education"
        prevText="Education"
        nextPage="/projects"
        nextText="Projects"
      />
      <Footer theme={props.theme} />
      <TopButton theme={props.theme} />
    </div>
  );
}
