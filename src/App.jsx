import React from 'react';
import CyberLaserCanvas from './components/CyberLaserCanvas';
import SpeedNavbar from './components/SpeedNavbar';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="app-layout">
      <CyberLaserCanvas />
      <SpeedNavbar />

      <div className="main-content-wrapper">
        <main className="section apply-section">
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="apply-hero">
              <h1
                className="hero-title"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  fontSize: 'clamp(2.1rem, 5vw, 3.4rem)',
                  marginBottom: '0.7rem',
                  lineHeight: 1.1
                }}
              >
                Internet <span style={{ color: 'var(--accent-red-bright)' }}>Speed Test</span>
              </h1>
              <p className="apply-subtitle">
                Official network diagnostics portal for <strong>CodeLABS</strong> at <strong>JMIT Radaur</strong>.
              </p>
            </div>

            <section
              aria-label="Internet speed test"
              style={{
                width: '100%',
                overflow: 'hidden',
                border: '1px solid #dce3ee',
                borderRadius: '20px',
                background: '#f7f9fc',
                boxShadow: '0 18px 55px rgba(0, 0, 0, 0.28)'
              }}
            >
              <iframe
                title="CodeLABS Internet Speed Test"
                src="https://mehla.speedtestcustom.com"
                width="100%"
                height="650"
                frameBorder="0"
                style={{
                  display: 'block',
                  width: '100%',
                  height: '650px',
                  border: 0,
                  background: '#f7f9fc',
                  colorScheme: 'light'
                }}
              />
            </section>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
