import React, { useState, useEffect } from 'react';
import { Cpu, Menu, X, ArrowRight, Phone } from 'lucide-react';

export default function Navbar({ onOpenApply, onOpenCounseling }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'About Us', href: '#about' },
    { label: 'Why ACE Embedded?', href: '#why-ace' },
    { label: 'Hardware Labs', href: '#hardware-stack' },
    { label: 'Admissions', href: '#admissions' },
    { label: 'Pollachi Campus', href: '#pollachi-campus' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <>
      <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container gap-4">
          {/* Brand */}
          <a href="#" className="nav-brand group shrink-0">
            <div className="nav-logo-icon transition-all duration-300 group-hover:scale-105 group-hover:-translate-y-0.5">
              <Cpu size={24} />
            </div>
            <div className="brand-text-group">
              <span className="brand-title tracking-tight">
                <span className="brand-title-ace">ACE</span>{' '}
                <span className="brand-title-embedded">EMBEDDED</span>
              </span>
              <span className="brand-subtitle">Training and Placement Academy</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <ul className="nav-links !hidden xl:!flex xl:shrink-0 xl:gap-5 2xl:gap-7">
            {navItems.map((item) => (
              <li key={item.label}>
                <a className="whitespace-nowrap" href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="nav-actions ml-auto gap-2 xl:ml-0 xl:gap-3">
            <button 
              className="btn btn-secondary !hidden whitespace-nowrap xl:!inline-flex"
              style={{ padding: '9px 16px', fontSize: '0.85rem' }}
              onClick={onOpenCounseling}
            >
              <Phone size={15} />
              <span>Counseling</span>
            </button>

            <button 
              className="btn btn-primary !hidden whitespace-nowrap xl:!inline-flex"
              style={{ padding: '9px 20px', fontSize: '0.88rem' }}
              onClick={onOpenApply}
            >
              <span>Apply Now</span>
              <ArrowRight size={15} />
            </button>

            <button 
              className="mobile-menu-btn !inline-flex items-center justify-center border-0 bg-transparent p-0 text-slate-800 xl:!hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="mobile-nav-drawer fixed inset-x-0 top-[70px] z-[999] flex flex-col gap-4 border-b border-slate-200 bg-white/95 px-6 py-5 shadow-xl backdrop-blur-md xl:hidden"
        >
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-slate-800 no-underline hover:text-sky-700"
            >
              {item.label}
            </a>
          ))}
          <div className="mt-2 flex flex-col gap-3">
            <button className="btn btn-secondary w-full" onClick={() => { setMobileMenuOpen(false); onOpenCounseling(); }}>
              <Phone size={16} /> Schedule Counseling
            </button>
            <button className="btn btn-primary w-full" onClick={() => { setMobileMenuOpen(false); onOpenApply(); }}>
              Apply for Next Cohort <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
