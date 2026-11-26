import React from 'react';
import { Calendar, FileDown, Sparkles } from 'lucide-react';

export default function FooterCTA({ onOpenCounseling, onOpenBrochure }) {
  return (
    <section className="section-padding" style={{ paddingBottom: '0' }}>
      <div className="container">
        <div className="footer-cta-box">
          <div style={{ display: 'inline-flex', marginBottom: '16px' }}>
            <span className="badge badge-rose">
              <Sparkles size={14} />
              <span>Next Cohort Admissions Open</span>
            </span>
          </div>

          <h2>
            Ready to build systems that <span className="gradient-text">power the real world?</span>
          </h2>

          <p>
            Take the leap from passive theory to mastering core hardware and firmware engineering. Secure your seat in India’s premier all-women embedded cohort.
          </p>

          <div className="footer-cta-buttons">
            <button className="btn btn-primary" onClick={onOpenCounseling}>
              <Calendar size={18} />
              <span>Schedule a Free Career Counseling Session</span>
            </button>

            <button className="btn btn-secondary" onClick={onOpenBrochure}>
              <FileDown size={18} />
              <span>Request Brochure</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
