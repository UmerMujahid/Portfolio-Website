import React from "react";
import { Link } from "react-router-dom";
import "./Greeting.css";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import umerHeroPortrait from "../../assets/images/umer-hero-portrait.jpg";

export default function Greeting(props) {
  return (
    <section className="jhero" id="greeting">
      <div className="wrap jhero-wrap">
        {/* Top "Hello!" badge with hand-drawn orange sparks */}
        <div className="jhero-hello-wrap">
          <span className="jhero-hello-pill">Hello!</span>
          <svg
            className="jhero-spark-top"
            width="30"
            height="30"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 22 C10 14, 14 9, 17 4"
              stroke="#ff7a1a"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M12 24 C17 19, 22 15, 28 13"
              stroke="#ff7a1a"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M15 27 C20 26, 25 25, 29 25"
              stroke="#ff7a1a"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Big centered editorial display headline */}
        <div className="jhero-headline-wrap">
          <h1 className="jhero-headline">
            I’m <span className="hl">Umer</span>,
            <br />
            AI &amp; Full Stack Engineer
          </h1>
          <svg
            className="jhero-spark-left"
            width="54"
            height="54"
            viewBox="0 0 56 56"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M42 12 C28 16, 17 21, 7 28"
              stroke="#ff7a1a"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M44 22 C33 30, 24 38, 17 48"
              stroke="#ff7a1a"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M48 31 C43 39, 39 46, 36 53"
              stroke="#ff7a1a"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* 3-column lower hero composition */}
        <div className="jhero-stage">
          {/* Left quote + socials */}
          <div className="jhero-col-left">
            <span className="jhero-quote-mark" aria-hidden="true">
              “
            </span>
            <p className="jhero-quote-text">
              Building multi-agent LLM workflows, BioBERT clinical NLP models,
              and full-stack products from FAST-NUCES Lahore.
            </p>
            <div className="jhero-socials on-white">
              <SocialMedia theme={props.theme} />
            </div>
          </div>

          {/* Center orange semicircle + circular studio portrait frame + frosted CTA pill */}
          <div className="jhero-col-center">
            <div className="jhero-semicircle" aria-hidden="true" />
            <div className="jhero-portrait-frame">
              <img
                src={umerHeroPortrait}
                alt="Umer Mujahid"
                className="jhero-portrait"
              />
            </div>
            <div className="jhero-cta-pill">
              <Link to="/projects" className="jhero-cta-primary">
                <span>Portfolio</span>
                <span aria-hidden="true">↗</span>
              </Link>
              <Link to="/contact" className="jhero-cta-secondary">
                Hire me
              </Link>
            </div>
          </div>

          {/* Right stars + experience metric */}
          <div className="jhero-col-right">
            <div className="jhero-stars" aria-label="5 out of 5">
              {[0, 1, 2, 3, 4].map((i) => (
                <svg
                  key={i}
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="#ff7a1a"
                  aria-hidden="true"
                >
                  <path d="M12 2.4l2.9 6 6.6.9-4.8 4.6 1.2 6.6L12 17.3l-5.9 3.2 1.2-6.6-4.8-4.6 6.6-.9L12 2.4z" />
                </svg>
              ))}
            </div>
            <p className="jhero-stat-num tabular">3+ Years</p>
            <p className="jhero-stat-label">CS Education Experience</p>
            <p className="jhero-stat-meta tabular">
              3.65 CGPA · 5x Dean’s List
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
