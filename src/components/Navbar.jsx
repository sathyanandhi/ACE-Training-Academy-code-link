import React, { useState, useEffect } from 'react';
import { Cpu, Menu, X, ArrowRight, Phone, MessageSquare } from 'lucide-react';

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
    { label: 'Why Ace?', href: '#why-ace' },
    { label: 'Hardware Labs', href: '#hardware-stack' },
    { label: 'Admissions', href: '#admissions' },
    { label: 'Pollachi Campus', href: '#pollachi-campus' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleLinkClick = (e, href) => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          {/* Brand */}
          <a href="#" className="nav-brand">
            <div className="nav-logo-icon">
              <Cpu size={24} />
            </div>
            <div className="brand-text-group">
              <span className="brand-title">ACE ACADEMY</span>
              <span className="brand-subtitle">Training &amp; Placement</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.label}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="nav-actions">
            <button 
              className="btn btn-secondary"
              style={{ padding: '9px 16px', fontSize: '0.85rem' }}
              onClick={onOpenCounseling}
            >
              <Phone size={15} />
              <span>Counseling</span>
            </button>

            <button 
              className="btn btn-primary"
              style={{ padding: '9px 20px', fontSize: '0.88rem' }}
              onClick={onOpenApply}
            >
              <span>Apply Now</span>
              <ArrowRight size={15} />
            </button>

            <button 
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '12px' }}>
            <button className="btn btn-secondary" onClick={() => { setMobileMenuOpen(false); onOpenCounseling(); }}>
              <Phone size={16} /> Schedule Counseling
            </button>
            <button className="btn btn-primary" onClick={() => { setMobileMenuOpen(false); onOpenApply(); }}>
              Apply for Next Cohort <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
