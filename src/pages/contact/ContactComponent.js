import React, { useState } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import EmberHero from "../../components/emberHero/EmberHero";
import TopButton from "../../components/topButton/TopButton";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";
import ArrowNavigation from "../../components/arrowNavigation/ArrowNavigation";
import umerContactPortrait from "../../assets/images/umer-contact-portrait.jpg";
import "./ContactComponent.css";
import { contactPageData, contactInfo } from "../../portfolio.js";

const ContactData = contactPageData.contactSection;
const addressSection = contactPageData.addressSection;
const phoneSection = contactPageData.phoneSection;

export default function Contact(props) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(contactInfo.email_address).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  return (
    <div className="page-shell">
      <Header theme={props.theme} />
      <main id="main-content" className="page-main">
        <EmberHero
          word="CONTACT"
          eyebrow="Direct channels & collaboration"
          title="Get in"
          highlight="Touch"
          description={ContactData.description}
        >
          <Button
            text="View Resume"
            href="/resume"
            variant="primary"
            icon={<span aria-hidden="true">↗</span>}
          />
        </EmberHero>

        <div className="ember-section wrap">
          <div className="contact-layout">
            {/* Studio portrait card */}
            <div className="contact-portrait-card">
              <img
                src={umerContactPortrait}
                alt="Umer Mujahid portrait"
                className="contact-portrait-img"
              />
            </div>

            {/* Direct details */}
            <div className="contact-details-card">
              <dl className="contact-spec-list">
                <div className="contact-spec-row">
                  <dt className="contact-spec-label">Email</dt>
                  <dd className="contact-spec-value contact-email-row">
                    <a href={`mailto:${contactInfo.email_address}`}>
                      {contactInfo.email_address}
                    </a>
                    <button
                      type="button"
                      className="copy-email-btn"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                    >
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </dd>
                </div>

                <div className="contact-spec-row">
                  <dt className="contact-spec-label">{phoneSection.title}</dt>
                  <dd className="contact-spec-value tabular">
                    <a
                      href={`tel:${phoneSection.subtitle.replace(/\s+/g, "")}`}
                    >
                      {phoneSection.subtitle}
                    </a>
                  </dd>
                </div>

                <div className="contact-spec-row">
                  <dt className="contact-spec-label">{addressSection.title}</dt>
                  <dd className="contact-spec-value contact-email-row">
                    <span>{addressSection.subtitle}</span>
                    <a
                      href={addressSection.location_map_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-maps-link"
                    >
                      Google Maps ↗
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="contact-social-block">
                <span className="contact-spec-label">Social Profiles</span>
                <SocialMedia theme={props.theme} />
              </div>
            </div>
          </div>
        </div>
      </main>

      <ArrowNavigation
        theme={props.theme}
        prevPage="/opensource"
        prevText="Open Source"
        nextPage="/home"
        nextText="Home"
      />
      <Footer theme={props.theme} />
      <TopButton theme={props.theme} />
    </div>
  );
}
