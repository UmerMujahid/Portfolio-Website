import React from "react";
import "./Skills.css";
import SkillSection from "./SkillSection";

export default function Skills(props) {
  return (
    <section className="services-band" id="skills">
      <div className="wrap services-inner">
        <div className="services-header">
          <h2 className="sec-title">
            My <span className="hl">Expertise</span>
          </h2>
          <p className="services-intro">
            Combining multi-agent AI engineering, clinical NLP research, and
            full-stack web systems to ship reliable, real-world software.
          </p>
        </div>

        <SkillSection theme={props.theme} />
      </div>
    </section>
  );
}
