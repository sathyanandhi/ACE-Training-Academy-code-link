import React from 'react';
import { Target, ShieldCheck, Users, Microchip, Flame, GitPullRequest } from 'lucide-react';

export default function AboutUs() {
  return (
    <section id="about" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <span className="badge badge-purple">
              <ShieldCheck size={14} />
              <span>About Us</span>
            </span>
          </div>
          <h2>
            Pioneering Core Engineering for <span className="gradient-text-alt">Women Innovators</span>
          </h2>
          <p>
            Closing the gender divide in deep hardware, silicon firmware, and mission-critical embedded development.
          </p>
        </div>

        {/* Mission and Standards Cards */}
        <div className="about-grid">
          {/* Card 1: Our Mission */}
          <div className="glass-card about-card-featured group transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-2xl">
            <div className="pillar-icon-box pillar-icon-rose transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110">
              <Target size={28} />
            </div>
            <span className="badge badge-rose" style={{ marginBottom: '8px' }}>Core Purpose</span>
            <h3 className="about-card-title transition-colors duration-200 group-hover:text-sky-700">Our Mission</h3>
            <p className="about-card-desc">
              ACE Embedded Training and Placement Academy was founded with a singular focus: to close the gender gap in core hardware and firmware engineering by creating a center of excellence where women master the toughest real-time embedded technologies.
            </p>
          </div>

          {/* Card 2: The Ace Standard */}
          <div className="glass-card about-card-featured group transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-2xl">
            <div className="pillar-icon-box pillar-icon-cyan transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110">
              <Flame size={28} />
            </div>
            <span className="badge badge-emerald" style={{ marginBottom: '8px' }}>Zero Compromise</span>
            <h3 className="about-card-title transition-colors duration-200 group-hover:text-sky-700">The Ace Standard</h3>
            <p className="about-card-desc">
              We reject passive video lectures and outdated textbook exercises. Every cohort at Ace is capped to ensure personalized code reviews, 1-on-1 hardware debugging sessions, and direct access to mentors who actively build commercial embedded products.
            </p>
          </div>
        </div>

        {/* 4 Pillars of Ace Standard */}
        <div className="standards-strip">
          <div className="standard-item group transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
            <div className="std-icon flex justify-center transition-transform duration-300 group-hover:scale-110">
              <Users size={24} />
            </div>
            <h5>Capped Cohorts</h5>
            <p>Strict limit of 20 seats per cohort to guarantee individual mentor review</p>
          </div>

          <div className="standard-item group transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
            <div className="std-icon flex justify-center transition-transform duration-300 group-hover:scale-110">
              <Microchip size={24} />
            </div>
            <h5>1-on-1 Hardware Debugging</h5>
            <p>Hands-on sessions with mixed-signal scopes, JTAG, and logic analyzers</p>
          </div>

          <div className="standard-item group transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
            <div className="std-icon flex justify-center transition-transform duration-300 group-hover:scale-110">
              <GitPullRequest size={24} />
            </div>
            <h5>Commercial Firmware</h5>
            <p>Adherence to MISRA-C rules, FreeRTOS architectures, and safe drivers</p>
          </div>

          <div className="standard-item group transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
            <div className="std-icon flex justify-center transition-transform duration-300 group-hover:scale-110">
              <ShieldCheck size={24} />
            </div>
            <h5>Active R&amp;D Mentors</h5>
            <p>Practicing system architects building commercial automotive &amp; IoT solutions</p>
          </div>
        </div>
      </div>
    </section>
  );
}
