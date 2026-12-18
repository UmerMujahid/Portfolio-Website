import React from "react";
import Header from "../../../components/header/Header";
import Footer from "../../../components/footer/Footer";
import TopButton from "../../../components/topButton/TopButton";
import Button from "../../../components/button/Button";
import "./Error.css";

export default function Error(props) {
  return (
    <div className="page-shell">
      <Header theme={props.theme} />
      <main id="main-content" className="page-main wrap error-container">
        <p className="error-code" aria-hidden="true">
          404
        </p>
        <h1 className="error-title">
          Page not <span className="hl">found</span>
        </h1>
        <p className="error-desc">
          The page you requested doesn’t exist or may have moved.
        </p>
        <Button
          text="Return Home"
          href="/home"
          variant="primary"
          icon={<span aria-hidden="true">↗</span>}
        />
      </main>
      <Footer theme={props.theme} />
      <TopButton theme={props.theme} />
    </div>
  );
}
