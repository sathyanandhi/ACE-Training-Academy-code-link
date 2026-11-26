import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

export default function PollachiCampus({ onShowToast }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    inquiryType: 'Admission & Batch Schedule',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please fill in your name and phone number');
      return;
    }
    setSubmitted(true);
    onShowToast(`Thank you ${formData.name}! Your inquiry for Pollachi Campus has been received.`);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        inquiryType: 'Admission & Batch Schedule',
        message: ''
      });
    }, 4000);
  };

  return (
    <section id="pollachi-campus" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <span className="badge badge-emerald">
              <MapPin size={14} />
              <span>Campus &amp; Contact</span>
            </span>
          </div>
          <h2>
            Pollachi Campus &amp; <span className="gradient-text">Center of Excellence</span>
          </h2>
          <p>
            Experience state-of-the-art hardware workbenches, mixed-signal lab instrumentation, and collaborate with your peers at our flagship Pollachi campus.
          </p>
        </div>

        <div className="campus-grid">
          {/* Left Column: Campus Info & Contact Details */}
          <div className="glass-card campus-info-card">
            <div>
              <div className="campus-badge-row">
                <span className="badge badge-rose">Flagship Training Hub</span>
                <span className="badge">Tamil Nadu</span>
              </div>

              <h3 className="campus-title">Ace Training &amp; Placement Academy</h3>
              <p className="campus-desc">
                Our Pollachi Center of Excellence is engineered specifically for deep-tech immersion. Equipped with individual hardware test stations, modern soldering bays, and dedicated interview boardrooms.
              </p>

              <div className="contact-detail-items">
                {/* Address */}
                <div className="contact-row">
                  <div className="contact-row-icon">
                    <MapPin size={20} />
                  </div>
                  <div className="contact-row-content">
                    <h5>Campus Address</h5>
                    <p>
                      Ace Training and Placement Academy (ATP)<br />
                      Center of Excellence in Embedded Systems<br />
                      Palakkad Main Road, Pollachi,<br />
                      Coimbatore District, Tamil Nadu &ndash; 642002, India.
                    </p>
                  </div>
                </div>

                {/* Direct Phone Numbers */}
                <div className="contact-row">
                  <div className="contact-row-icon">
                    <Phone size={20} />
                  </div>
                  <div className="contact-row-content">
                    <h5>Direct Admissions &amp; Placement Hotline</h5>
                    <p>
                      <a href="tel:+919842212345">+91 98422 12345</a> &nbsp;|&nbsp; 
                      <a href="tel:+919842267890">+91 98422 67890</a>
                    </p>
                    <p style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: '2px' }}>
                      Placement Cell: <a href="tel:+919443311223">+91 94433 11223</a>
                    </p>
                  </div>
                </div>

                {/* WhatsApp & Email */}
                <div className="contact-row">
                  <div className="contact-row-icon">
                    <Mail size={20} />
                  </div>
                  <div className="contact-row-content">
                    <h5>Email &amp; WhatsApp Desk</h5>
                    <p>
                      <a href="mailto:admissions@acetraining.ac.in">admissions@acetraining.ac.in</a><br />
                      <a href="https://wa.me/919842212345" target="_blank" rel="noopener noreferrer" style={{ color: '#25D366' }}>
                        WhatsApp: +91 98422 12345 (Instant Chat)
                      </a>
                    </p>
                  </div>
                </div>

                {/* Lab Hours */}
                <div className="contact-row">
                  <div className="contact-row-icon">
                    <Clock size={20} />
                  </div>
                  <div className="contact-row-content">
                    <h5>Lab Hours &amp; Counseling Walk-ins</h5>
                    <p>
                      Monday &ndash; Saturday: 9:00 AM &ndash; 6:30 PM<br />
                      <span style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
                        Extended 24/7 lab access for cohort capstone builds
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <a 
                href="https://maps.google.com/?q=Pollachi,Tamil+Nadu" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-secondary"
                style={{ width: '100%', fontSize: '0.88rem' }}
              >
                <MapPin size={16} /> Open in Google Maps
              </a>
            </div>
          </div>

          {/* Right Column: Instant Message / Inquiry Form */}
          <div className="glass-card inquiry-form-card" id="contact">
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '48px 16px' }}>
                <CheckCircle2 size={56} style={{ color: '#10b981', margin: '0 auto 16px' }} />
                <h4 style={{ fontSize: '1.4rem', color: '#fff', marginBottom: '8px' }}>Inquiry Submitted!</h4>
                <p style={{ color: '#94a3b8', fontSize: '0.95rem' }}>
                  Our academic advisor from the Pollachi center will connect with you within 2 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3>Send an Inquiry to Pollachi Desk</h3>
                <p>Have questions about upcoming cohort dates, hardware labs, or hostel accommodation?</p>

                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Priyadharshini M"
                    className="form-control"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number (WhatsApp) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98422 XXXXX"
                    className="form-control"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="priya@example.com"
                    className="form-control"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Inquiry Focus</label>
                  <select
                    className="form-control"
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                  >
                    <option value="Admission & Batch Schedule">Admission &amp; Next Batch Dates</option>
                    <option value="Placement Records & Drives">Placement Records &amp; Hiring Drives</option>
                    <option value="Fee & Scholarship Options">Fee Structure &amp; Women in Tech Scholarships</option>
                    <option value="Pollachi Campus Visit">Schedule In-Person Campus Lab Visit</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Your Message</label>
                  <textarea
                    placeholder="Tell us about your background (college/branch or current job) and your goals..."
                    className="form-control"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }}>
                  <Send size={16} />
                  <span>Submit Inquiry to Pollachi Campus</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
