import React, { Component } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import EmberHero from "../../components/emberHero/EmberHero";
import "./Resume.css";
import myResumePdf from "../../assets/docs/AI_Resume_3.pdf";
import { Document, Page, pdfjs } from "react-pdf";
import Button from "../../components/button/Button";
import { greeting } from "../../portfolio";
import TopButton from "../../components/topButton/TopButton";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export default class ResumePage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      pageWidth: null,
      numPages: null,
      currentPage: 1,
      isLoading: true,
      error: null,
    };
  }

  componentDidMount() {
    this.setPageWidth();
    window.addEventListener("resize", this.setPageWidth);
  }

  componentWillUnmount() {
    window.removeEventListener("resize", this.setPageWidth);
  }

  setPageWidth = () => {
    const width = window.innerWidth;
    let pageWidth;

    if (width > 1120) {
      pageWidth = 880;
    } else if (width > 768) {
      pageWidth = Math.min(720, width - 96);
    } else {
      pageWidth = Math.max(280, width - 56);
    }

    this.setState({ pageWidth });
  };

  onDocumentLoadSuccess = ({ numPages }) => {
    this.setState({
      numPages,
      isLoading: false,
      error: null,
    });
  };

  onDocumentLoadError = (error) => {
    console.error("Error loading PDF:", error);
    this.setState({
      error:
        "Unable to render the PDF preview right now. Use Download PDF above.",
      isLoading: false,
    });
  };

  goToPreviousPage = () => {
    this.setState((prevState) => ({
      currentPage: Math.max(prevState.currentPage - 1, 1),
    }));
  };

  goToNextPage = () => {
    this.setState((prevState) => ({
      currentPage: Math.min(prevState.currentPage + 1, prevState.numPages),
    }));
  };

  render() {
    const { pageWidth, numPages, currentPage, isLoading, error } = this.state;

    return (
      <div className="page-shell">
        <Header theme={this.props.theme} />
        <main id="main-content" className="page-main">
          <EmberHero
            word="RESUME"
            eyebrow="Curriculum Vitae · PDF"
            title="My"
            highlight="Resume"
            description="Complete summary of BS Computer Science at FAST-NUCES, AI/ML & Full Stack internships, flagship projects, and technical stack."
          >
            <Button
              text="Download PDF"
              newTab={true}
              href={greeting.resumeLink}
              variant="primary"
              icon={<span aria-hidden="true">↓</span>}
            />
          </EmberHero>

          <section className="ember-section wrap">
            <div className="resume-viewer-card">
              {isLoading && !error && (
                <div className="resume-skeleton" aria-label="Loading document">
                  <div className="skel-line skel-title" />
                  <div className="skel-line skel-sub" />
                  <div className="skel-block" />
                  <div className="skel-block" />
                  <div className="skel-block skel-short" />
                </div>
              )}

              {error && (
                <div className="resume-status">
                  <p>{error}</p>
                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="ui-btn ui-btn-secondary"
                  >
                    Reload preview
                  </button>
                </div>
              )}

              {!error && (
                <div className="resume-page">
                  <Document
                    file={myResumePdf}
                    onLoadSuccess={this.onDocumentLoadSuccess}
                    onLoadError={this.onDocumentLoadError}
                    loading={
                      <div
                        className="resume-skeleton"
                        aria-label="Loading document"
                      >
                        <div className="skel-line skel-title" />
                        <div className="skel-line skel-sub" />
                        <div className="skel-block" />
                      </div>
                    }
                  >
                    {pageWidth && (
                      <Page
                        pageNumber={currentPage}
                        width={pageWidth}
                        loading={
                          <div
                            className="resume-skeleton"
                            aria-label="Loading page"
                          >
                            <div className="skel-line skel-title" />
                            <div className="skel-block" />
                          </div>
                        }
                      />
                    )}
                  </Document>

                  {numPages && numPages > 1 && (
                    <div className="pagination-controls">
                      <button
                        type="button"
                        onClick={this.goToPreviousPage}
                        disabled={currentPage === 1}
                        className="pagination-btn"
                      >
                        Previous
                      </button>
                      <span className="page-info tabular" aria-live="polite">
                        Page {currentPage} of {numPages}
                      </span>
                      <button
                        type="button"
                        onClick={this.goToNextPage}
                        disabled={currentPage === numPages}
                        className="pagination-btn"
                      >
                        Next
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        </main>
        <Footer theme={this.props.theme} />
        <TopButton theme={this.props.theme} />
      </div>
    );
  }
}
