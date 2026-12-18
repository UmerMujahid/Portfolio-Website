import React from "react";
import "./Footer.css";
import { greeting, contactInfo } from "../../portfolio.js";

export default function Footer() {
  return (
    <footer className="ember-footer">
      <div className="wrap ember-footer-bottom">
        <div className="ember-footer-brand">
          <span className="pill-brand-badge" aria-hidden="true">
            UM
          </span>
          <div>
            <p className="ember-footer-name">{greeting.title}</p>
            <p className="ember-footer-sub">
              {contactInfo.email_address} · Lahore, Pakistan
            </p>
          </div>
        </div>

        <p className="ember-footer-copy tabular">
          © {new Date().getFullYear()} {greeting.title}
        </p>
      </div>
    </footer>
  );
}
