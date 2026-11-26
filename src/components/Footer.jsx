import React from 'react';
import { Cpu, Heart, MapPin, Phone, Mail, Globe, Share2, ExternalLink } from 'lucide-react';

export default function Footer({ onOpenApply, onOpenCounseling, onOpenBrochure }) {
  return (
    <footer className="main-footer">
      <div className="container">
        <div className="footer-top-grid">
          {/* Brand Col */}
          <div className="footer-col">
            <div className="nav-brand" style={{ marginBottom: '16px' }}>
              <div className="nav-logo-icon">
                <Cpu size={24} />
              </div>
              <div className="brand-text-group">
                <span className="brand-title">ACE ACADEMY</span>
                <span className="brand-subtitle">Training &amp; Placement</span>
              </div>
            </div>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '20px' }}>
              India’s premier all-women elite training and placement academy for real-time embedded systems, ARM architectures, and firmware engineering.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a href="#" className="pillar-icon-box pillar-icon-cyan" style={{ width: '36px', height: '36px' }} aria-label="Website">
                <Globe size={18} />
              </a>
              <a href="#" className="pillar-icon-box pillar-icon-purple" style={{ width: '36px', height: '36px' }} aria-label="Social">
                <Share2 size={18} />
              </a>
              <a href="#" className="pillar-icon-box pillar-icon-rose" style={{ width: '36px', height: '36px' }} aria-label="Community">
                <ExternalLink size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h5>Quick Navigation</h5>
            <ul className="footer-links">
              <li><a href="#about">About Our Mission</a></li>
              <li><a href="#why-ace">Why Ace Academy?</a></li>
              <li><a href="#hardware-stack">Real-Time Hardware Labs</a></li>
              <li><a href="#admissions">Who Can Apply?</a></li>
              <li><a href="#admissions">Admission Roadmap</a></li>
              <li><a href="#pollachi-campus">Pollachi Campus</a></li>
            </ul>
          </div>

          {/* Core Stacks */}
          <div className="footer-col">
            <h5>Core Curriculum</h5>
            <ul className="footer-links">
              <li><a href="#hardware-stack">ARM Cortex-M4 Architecture</a></li>
              <li><a href="#hardware-stack">FreeRTOS Kernel &amp; Concurrency</a></li>
              <li><a href="#hardware-stack">Automotive CAN &amp; CAN-FD Bus</a></li>
              <li><a href="#hardware-stack">Embedded C &amp; MISRA Standards</a></li>
              <li><a href="#hardware-stack">Logic Analyzers &amp; Oscilloscopes</a></li>
              <li><a href="#hardware-stack">Hardware Driver Bring-up</a></li>
            </ul>
          </div>

          {/* Campus & Admissions */}
          <div className="footer-col">
            <h5>Pollachi Admissions</h5>
            <p style={{ fontSize: '0.88rem', color: '#94a3b8', marginBottom: '12px', lineHeight: '1.5' }}>
              <strong style={{ color: '#fff' }}>Pollachi Center:</strong><br />
              Palakkad Main Road, Pollachi, Coimbatore, TN 642002
            </p>
            <p style={{ fontSize: '0.88rem', color: '#94a3b8', marginBottom: '8px' }}>
              Hotline: <a href="tel:+919842212345" style={{ color: '#38bdf8', textDecoration: 'none' }}>+91 98422 12345</a>
            </p>
            <p style={{ fontSize: '0.88rem', color: '#94a3b8', marginBottom: '16px' }}>
              Email: <a href="mailto:admissions@acetraining.ac.in" style={{ color: '#38bdf8', textDecoration: 'none' }}>admissions@acetraining.ac.in</a>
            </p>
            <button className="btn btn-rose" style={{ padding: '8px 16px', fontSize: '0.82rem' }} onClick={onOpenApply}>
              Apply for Next Cohort
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <div>
            &copy; {new Date().getFullYear()} Ace Training and Placement Academy (ATP). All rights reserved.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>Empowering Women in Core Engineering</span>
            <Heart size={14} style={{ color: '#ec4899', fill: '#ec4899' }} />
          </div>
        </div>
      </div>
    </footer>
  );
}
