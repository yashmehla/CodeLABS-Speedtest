import React from 'react';
import LabsLogoSvg from './LabsLogoSvg';
import { getMainSiteUrl, getApplyUrl } from '../utils/navigation';

const GITHUB_ORG = 'https://github.com/thecodelabsorg';

export default function Footer() {
  const mainSiteUrl = getMainSiteUrl();
  const applyUrl = getApplyUrl();

  return (
    <footer className="footer" aria-label="Site Footer">
      <div className="container">
        <div className="footer-main-grid">
          <div>
            <a
              href={mainSiteUrl}
              className="brand-link"
              style={{ marginBottom: '1rem' }}
              aria-label="CodeLABS Home"
            >
              <img
                src="/assets/logo.png"
                alt="CodeLABS Logo"
                className="brand-logo-img"
              />
              <span className="brand-wordmark">
                <span className="brand-code">Code</span>
                <LabsLogoSvg />
              </span>
            </a>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', lineHeight: 1.6, maxWidth: '340px', marginBottom: '0.5rem' }}>
              Official Technical &amp; Computing Club of <strong>Seth Jai Parkash Mukand Lal Institute of Engineering and Technology (JMIT)</strong>, Radaur, Haryana.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
              Contact us at <a href="mailto:codelabs@jmit.ac.in" style={{ color: 'var(--accent-red-bright)', textDecoration: 'none' }}>codelabs@jmit.ac.in</a>
            </p>
            <div style={{ width: '190px', maxWidth: '72vw', marginTop: '1.35rem', opacity: 0.9 }} title="CodeLABS">
              <img
                src="/assets/logo-barcode.png"
                alt="CodeLABS Barcode Logo"
                width={1024}
                height={351}
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>

          <div>
            <div className="footer-head">Navigation</div>
            <ul className="footer-nav-list">
              <li><a href={mainSiteUrl}>Overview</a></li>
              <li><a href={`${mainSiteUrl}/domains`}>Domains</a></li>
              <li><a href={`${mainSiteUrl}/members`}>Members &amp; Leads</a></li>
              <li><a href={`${mainSiteUrl}/events`}>Events Pipeline</a></li>
              <li><a href={`${mainSiteUrl}/news`}>Official Newsroom</a></li>
              <li><a href={`${mainSiteUrl}/verify`}>Verify Credentials</a></li>
              <li><a href={applyUrl} target="_blank" rel="noopener noreferrer">Candidate Intake</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-head">3 Domain Tracks</div>
            <ul className="footer-nav-list">
              <li><a href={`${mainSiteUrl}/domains#domain-ai`}>AI &amp; Machine Learning</a></li>
              <li><a href={`${mainSiteUrl}/domains#domain-dev`}>Development (MERN &amp; Java)</a></li>
              <li><a href={`${mainSiteUrl}/domains#domain-dsa`}>Technical (DSA in C++ &amp; Java)</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-head">Community &amp; Governance</div>
            <ul className="footer-nav-list">
              <li><a href={GITHUB_ORG} target="_blank" rel="noopener noreferrer">GitHub Organization</a></li>
              <li><a href="https://www.linkedin.com/company/thecodelabsorg/" target="_blank" rel="noopener noreferrer">LinkedIn Page</a></li>
              <li><a href="https://jmit.ac.in" target="_blank" rel="noopener noreferrer">JMIT Official Page</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom-line">
          <div>&copy; 2026 CodeLABS JMIT Radaur. All rights reserved.</div>
          <div>Student Computing &amp; Engineering Community &bull; JMIT Radaur</div>
        </div>
      </div>
    </footer>
  );
}
