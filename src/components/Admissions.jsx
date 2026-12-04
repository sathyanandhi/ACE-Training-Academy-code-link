import React from 'react';
import { GraduationCap, Briefcase, RefreshCw, FileText, CheckSquare, PhoneCall, ArrowRight, HelpCircle } from 'lucide-react';

export default function Admissions({ onOpenApply, onOpenDiagnostic }) {
  const applicants = [
    {
      title: 'Engineering Students & Graduates',
      desc: 'Final-year students or graduates in ECE, EEE, E&I, Mechatronics, or Computer Science eager to bypass IT mass recruitment and secure core R&D product roles.',
      icon: GraduationCap,
      borderClass: '',
      tags: ['ECE / EEE / E&I', 'Mechatronics', 'Computer Science', 'Freshers & Final Year']
    },
    {
      title: 'IT to Core Transition Engineers',
      desc: 'Women engineers currently working in IT testing, maintenance, or generic software support looking to pivot into high-paying core embedded firmware and IoT development.',
      icon: Briefcase,
      borderClass: 'alt-purple',
      tags: ['Software Developers', 'QA / Support Roles', 'IT Engineers', 'Career Switchers']
    },
    {
      title: 'Women Returning After Career Break',
      desc: 'Women returning to the workforce after a personal or maternity break who want to refresh fundamentals and master modern ARM, FreeRTOS, and RTOS stacks.',
      icon: RefreshCw,
      borderClass: 'alt-rose',
      tags: ['Career Relaunch', 'Upskilling Track', 'Mentorship Support', 'Flexible Practice']
    }
  ];

  const steps = [
    {
      num: '1',
      title: 'Online Application',
      desc: 'Submit your academic background, degree branch, and primary engineering area of interest through our quick portal.',
      icon: FileText
    },
    {
      num: '2',
      title: 'Aptitude & C Fundamentals Assessment',
      desc: 'A 45-minute diagnostic test to evaluate your logical reasoning and basic programming grasp (pointers, memory, binary logic).',
      icon: CheckSquare
    },
    {
      num: '3',
      title: '1-on-1 Counseling Call',
      desc: 'Speak with an academic advisor to select the right track, review your cohort batch schedule, and explore scholarship options.',
      icon: PhoneCall
    }
  ];

  return (
    <section id="admissions" className="section-padding">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <span className="badge badge-purple">
              <GraduationCap size={14} />
              <span>Admissions</span>
            </span>
          </div>
          <h2>
            Your Gateway to a <span className="gradient-text">Core Engineering Career</span>
          </h2>
          <p>
            Selective cohorts designed for ambitious women engineers determined to build impactful systems in hardware and firmware.
          </p>
        </div>

        <div className="admissions-wrapper">
          {/* Who Can Apply */}
          <div>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <h3 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#0f172a', marginBottom: '8px' }}>
                Who Can Apply?
              </h3>
              <p style={{ color: '#475569', fontSize: '0.98rem' }}>
                Engineers from diverse paths who share a passion for hardware-software integration.
              </p>
            </div>

            <div className="eligibility-grid">
              {applicants.map((app, idx) => {
                const IconComponent = app.icon;
                return (
                  <div
                    key={idx}
                    className={`glass-card eligibility-card ${app.borderClass} group transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-2xl`}
                  >
                    <div>
                      <div className="pillar-icon-box pillar-icon-cyan mb-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110" style={{ width: '46px', height: '46px' }}>
                        <IconComponent size={22} />
                      </div>
                      <h3 className="transition-colors duration-200 group-hover:text-sky-700">{app.title}</h3>
                      <p>{app.desc}</p>
                    </div>
                    <div className="eligibility-tags">
                      {app.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="eligibility-tag transition-transform duration-200 hover:-translate-y-0.5 hover:bg-sky-50 hover:text-sky-700">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Admission Process */}
          <div>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <h3 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#0f172a', marginBottom: '8px' }}>
                Admission Process
              </h3>
              <p style={{ color: '#475569', fontSize: '0.98rem' }}>
                A streamlined, 3-step evaluation designed to assess potential, not rote memory.
              </p>
            </div>

            <div className="process-timeline">
              {steps.map((step) => {
                return (
                  <div
                    key={step.num}
                    className="process-step-card group transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl"
                  >
                    <div className="step-badge transition-transform duration-300 group-hover:scale-110">{step.num}</div>
                    <h4 className="transition-colors duration-200 group-hover:text-sky-700">{step.title}</h4>
                    <p>{step.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Diagnostic helper CTA */}
            <div style={{ marginTop: '36px', textAlign: 'center', display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <button className="btn btn-primary" onClick={onOpenApply}>
                <span>Start Online Application</span>
                <ArrowRight size={16} />
              </button>

              <button className="btn btn-secondary" onClick={onOpenDiagnostic}>
                <HelpCircle size={16} />
                <span>Try Sample Diagnostic Questions</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
