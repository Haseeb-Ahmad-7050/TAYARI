import { memo, useCallback, useState } from "react";
import AppShell from "./AppShell.jsx";
import "./PastPaperViewer.css";

export default memo(function PastPaperViewer({ onNavigate }) {
  const handleStartTest = useCallback(() => onNavigate("PastPaperTest"), [onNavigate]);
  const handleBack = useCallback(() => onNavigate("MockTest"), [onNavigate]);
  const [pdfError, setPdfError] = useState(false);

  const pdfPath = "/UHS-MDCAT-2025-Past-Paper-mdcatguide.pdf";

  return (
    <AppShell active="PastPaper" title="UHS MDCAT 2025 Past Paper" onNavigate={onNavigate}>
      <section className="past-paper-header">
        <div className="past-paper-header__content">
          <button className="btn btn--secondary btn--icon" onClick={handleBack} aria-label="Back to Mock Test">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span>Back</span>
          </button>
          <div className="past-paper-header__info">
            <h2 className="past-paper-header__title">UHS MDCAT 2025 Past Paper</h2>
            <p className="past-paper-header__subtitle">Official past paper from mdcatguide.com</p>
          </div>
          <div className="past-paper-header__actions">
            <a
              href={pdfPath}
              download
              className="btn btn--primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn__icon">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </section>

      <section className="past-paper-viewer">
        <div className="pdf-container">
          {pdfError ? (
            <div className="pdf-fallback" style={{ padding: "48px 24px", textAlign: "center", color: "var(--color-muted)" }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: 48, height: 48, margin: "0 auto 16px" }}>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              <p style={{ fontWeight: 600, marginBottom: 8 }}>PDF not available</p>
              <p>The past paper PDF could not be loaded. Use the interactive test below instead.</p>
            </div>
          ) : (
            <iframe
              src={pdfPath}
              className="pdf-iframe"
              title="UHS MDCAT 2025 Past Paper"
              allow="fullscreen"
              onError={() => setPdfError(true)}
              onLoad={(e) => {
                try {
                  const doc = e.target.contentDocument;
                  if (doc && doc.title === "") setPdfError(true);
                } catch {
                  // cross-origin — PDF is loading fine
                }
              }}
            />
          )}
        </div>
      </section>

      <section className="past-paper-footer">
        <div className="past-paper-footer__actions">
          <button className="btn btn--secondary" onClick={handleBack}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span>Back to Settings</span>
          </button>
          <button className="btn btn--primary" onClick={handleStartTest}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            <span>Start This Past Paper</span>
          </button>
        </div>
      </section>
    </AppShell>
  );
});