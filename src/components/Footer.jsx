import React from 'react';
import { Cpu, Heart } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/ace-embedded-academy',
    hoverClass: 'hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:shadow-[0_8px_20px_-6px_rgba(10,102,194,0.6)]',
    iconColor: 'text-[#0A66C2]',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    )
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/aceembeddedpollachi',
    hoverClass: 'hover:border-pink-500 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 hover:text-white hover:shadow-[0_8px_20px_-6px_rgba(236,72,153,0.6)]',
    iconColor: 'text-pink-600',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    )
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@aceembeddedpollachi',
    hoverClass: 'hover:border-[#FF0000] hover:bg-[#FF0000] hover:text-white hover:shadow-[0_8px_20px_-6px_rgba(255,0,0,0.55)]',
    iconColor: 'text-[#FF0000]',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.56 12 3.56 12 3.56s-7.5 0-9.38.51A3.01 3.01 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.13c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.01 3.01 0 0 0 2.12-2.13A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.57V8.43L15.82 12 9.6 15.57z" />
      </svg>
    )
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/aceembeddedpollachi',
    hoverClass: 'hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white hover:shadow-[0_8px_20px_-6px_rgba(24,119,242,0.6)]',
    iconColor: 'text-[#1877F2]',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    )
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/918903244452',
    hoverClass: 'hover:border-[#25D366] hover:bg-[#25D366] hover:text-white hover:shadow-[0_8px_20px_-6px_rgba(37,211,102,0.6)]',
    iconColor: 'text-[#16a34a]',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M12.04 2a9.93 9.93 0 0 0-8.48 15.14L2 22l5-1.53A9.94 9.94 0 1 0 12.04 2m5.81 14.07c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13s.78-2.22 1.05-2.52c.28-.3.61-.38.81-.38h.59c.19 0 .44-.07.69.53.26.62.88 2.15.96 2.3.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.32-.13.62.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.08.13.08.73-.17 1.4z" />
      </svg>
    )
  }
];

export default function Footer({ onOpenApply }) {
  return (
    <footer className="main-footer !py-12 md:!py-16">
      <div className="container">
        <div className="footer-top-grid !mb-10 !grid !grid-cols-1 !gap-8 sm:!grid-cols-2 lg:!grid-cols-[1.4fr_0.95fr_1fr_1.35fr] lg:!gap-10">
          {/* Brand Col */}
          <div className="footer-col min-w-0">
            <div className="nav-brand group mb-4">
              <div className="nav-logo-icon shrink-0 transition-all duration-300 group-hover:scale-105">
                <Cpu size={24} />
              </div>
              <div className="brand-text-group min-w-0">
                <span className="brand-title tracking-tight">
                  <span className="brand-title-ace">ACE</span>{' '}
                  <span className="brand-title-embedded">EMBEDDED</span>
                </span>
                <span className="brand-subtitle">Training and Placement Academy</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-600">
              India’s premier all-women elite training and placement academy for real-time embedded systems, ARM architectures, and firmware engineering.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-col min-w-0">
            <h5 className="!mb-4 text-base font-bold text-slate-900">Quick Navigation</h5>
            <ul className="footer-links !gap-2.5">
              <li><a className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-sky-700" href="#about">About Our Mission</a></li>
              <li><a className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-sky-700" href="#why-ace">Why ACE Embedded?</a></li>
              <li><a className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-sky-700" href="#hardware-stack">Real-Time Hardware Labs</a></li>
              <li><a className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-sky-700" href="#admissions">Who Can Apply?</a></li>
              <li><a className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-sky-700" href="#admissions">Admission Roadmap</a></li>
              <li><a className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-sky-700" href="#pollachi-campus">Pollachi Campus</a></li>
            </ul>
          </div>

          {/* Core Stacks */}
          <div className="footer-col min-w-0">
            <h5 className="!mb-4 text-base font-bold text-slate-900">Core Curriculum</h5>
            <ul className="footer-links !gap-2.5">
              <li><a className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-sky-700" href="#hardware-stack">ARM Cortex-M4 Architecture</a></li>
              <li><a className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-sky-700" href="#hardware-stack">FreeRTOS Kernel &amp; Concurrency</a></li>
              <li><a className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-sky-700" href="#hardware-stack">Automotive CAN &amp; CAN-FD Bus</a></li>
              <li><a className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-sky-700" href="#hardware-stack">Embedded C &amp; MISRA Standards</a></li>
              <li><a className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-sky-700" href="#hardware-stack">Logic Analyzers &amp; Oscilloscopes</a></li>
              <li><a className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-sky-700" href="#hardware-stack">Hardware Driver Bring-up</a></li>
            </ul>
          </div>

          {/* Campus & Admissions */}
          <div className="footer-col min-w-0">
            <h5 className="!mb-4 text-base font-bold text-slate-900">Pollachi Admissions</h5>
            <p className="mb-3 text-sm leading-relaxed text-slate-600">
              <strong className="text-slate-900">Pollachi Campus:</strong><br />
              85 K-7 Puram, Sakthi Industrial Estate (Opp),<br />
              Udumalpet Road, Pollachi 642003, TN, India
            </p>
            <p className="mb-2 text-sm text-slate-600">
              Hotline:{' '}
              <a href="tel:8903244452" className="font-medium text-sky-700 no-underline hover:underline">8903244452</a>
              {' '}&bull;{' '}
              <a href="tel:9952418496" className="font-medium text-sky-700 no-underline hover:underline">9952418496</a>
            </p>
            <p className="mb-4 break-words text-sm text-slate-600">
              Email:{' '}
              <a href="mailto:admissions@acetrainingpollachi.in" className="font-medium text-sky-700 no-underline hover:underline">
                admissions@acetrainingpollachi.in
              </a>
            </p>
            <button
              className="btn btn-rose w-full sm:w-auto"
              style={{ padding: '10px 18px', fontSize: '0.84rem' }}
              onClick={onOpenApply}
            >
              Apply for Next Cohort
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar !flex !flex-col !items-center !justify-between !gap-4 !border-t !border-slate-200 !pt-6 !text-center text-xs sm:text-sm lg:!flex-row lg:!text-left">
          <div className="text-slate-500">
            &copy; {CURRENT_YEAR} ACE Embedded Training and Placement Academy. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <div className="flex items-center gap-1.5 text-slate-600">
              <span>Empowering Women in Core Engineering</span>
              <Heart size={14} className="shrink-0 fill-pink-500 text-pink-500" />
            </div>
            <span className="hidden text-slate-300 sm:inline">|</span>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={`bottom-${social.name}`}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/90 bg-white/95 shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 ${social.iconColor} ${social.hoverClass}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
