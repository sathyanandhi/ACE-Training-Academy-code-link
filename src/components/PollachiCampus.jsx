import React, { useState } from 'react';
import { MapPin, Clock, Phone, MessageCircle, Send, CheckCircle2, Navigation, Cpu, ShieldCheck, Bus, Briefcase, Loader2, AlertCircle, RotateCcw } from 'lucide-react';
import { OFFICE_EMAIL, sendToOfficeEmail } from '../utils/sendOfficeEmail';

const CAMPUS_DMS = `10°39'26.3"N 77°02'27.6"E`;
const CAMPUS_COORDINATES = '10.657306,77.041';
const GMAP_EMBED_SRC = `https://www.google.com/maps?q=${CAMPUS_COORDINATES}&z=17&output=embed`;
const GMAP_LINK = `https://www.google.com/maps/search/?api=1&query=${CAMPUS_COORDINATES}`;

export default function PollachiCampus({ onShowToast }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    inquiryType: 'Admission & Batch Schedule',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || isSubmitting) {
      if (!formData.name || !formData.phone) {
        alert('Please fill in your name and phone number');
      }
      return;
    }

    setIsSubmitting(true);
    const inquiryText = [
      `Pollachi Campus Inquiry (${formData.inquiryType})`,
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      `Email: ${formData.email || 'Not provided'}`,
      '',
      'Message:',
      formData.message || 'Not provided'
    ].join('\n');
    const attachmentName = `ACE-Inquiry-${formData.name.trim().replace(/[^a-z0-9]+/gi, '-') || 'Applicant'}.txt`;

    const result = await sendToOfficeEmail({
      subject: `Pollachi Campus Inquiry - ${formData.inquiryType} (${formData.name})`,
      replyTo: formData.email || undefined,
      fields: {
        'Form Type': 'Pollachi Campus Inquiry',
        'Full Name': formData.name,
        'Phone (WhatsApp)': formData.phone,
        'Email Address': formData.email || 'Not provided',
        'Inquiry Focus': formData.inquiryType,
        'Message': formData.message || 'Not provided'
      },
      attachmentName,
      attachmentContent: inquiryText
    });

    setIsSubmitting(false);
    setSubmitResult(result);
    onShowToast(
      result.delivered
        ? `Thank you ${formData.name}! Your inquiry has been sent directly to ${OFFICE_EMAIL}.`
        : result.message
    );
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
          <div className="glass-card campus-info-card group transition-all duration-300 hover:-translate-y-1.5">
            <div>
              <div className="campus-badge-row">
                <span className="badge badge-rose">Flagship Training Hub</span>
                <span className="badge">Tamil Nadu</span>
              </div>

              <h3 className="campus-title"> ACE Embedded Training &amp; Placement Academy</h3>
              <p className="campus-desc">
                Our Pollachi Center of Excellence is engineered specifically for deep-tech immersion. Equipped with individual hardware test stations, modern soldering bays, and dedicated interview boardrooms.
              </p>

              <div className="contact-detail-items">
                {/* 1. Pollachi Campus Address */}
                <div className="contact-row">
                  <div className="contact-row-icon contact-row-icon-emerald">
                    <MapPin size={22} />
                  </div>
                  <div className="contact-row-content">
                    <h5>Pollachi Campus Address</h5>
                    <p>
                      ACE Embedded Training &amp; Placement Academy (ATP),<br />
                      85 K-7 Puram, Sakthi Industrial Estate (Opp),<br />
                      Udumalpet Road, Pollachi 642003, Tamil Nadu, India
                    </p>
                    <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-700 border border-emerald-200">
                      <Navigation size={12} />
                      <span>GPS: {CAMPUS_DMS}</span>
                    </p>
                  </div>
                </div>

                {/* 2. Batch & Lab Timings */}
                <div className="contact-row">
                  <div className="contact-row-icon contact-row-icon-amber">
                    <Clock size={22} />
                  </div>
                  <div className="contact-row-content">
                    <h5>Batch &amp; Lab Timings</h5>
                    <p style={{ marginBottom: '4px' }}>
                      <strong>Weekday Career Tracks:</strong> Mon &ndash; Fri (9:30 AM &ndash; 4:30 PM)
                    </p>
                    <p>
                      <strong>Weekend Bootcamps:</strong> Sat &amp; Sun (10:00 AM &ndash; 5:00 PM)
                    </p>
                  </div>
                </div>

                {/* 3. Admissions & Counseling Desk */}
                <div className="contact-row">
                  <div className="contact-row-icon contact-row-icon-cyan">
                    <Phone size={22} />
                  </div>
                  <div className="contact-row-content">
                    <h5>Admissions &amp; Counseling Desk</h5>
                    <p style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '4px' }}>
                      <a href="tel:8903244452" style={{ color: '#0369a1' }}>8903244452</a>
                      &nbsp;&bull;&nbsp;
                      <a href="tel:9952418496" style={{ color: '#0369a1' }}>9952418496</a>
                    </p>
                    <p>
                      <a href="mailto:admissions@acetrainingpollachi.in" style={{ color: '#334155' }}>
                        admissions@acetrainingpollachi.in
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Campus Facilities & Landmarks */}
              <div className="mt-6 rounded-xl border border-sky-200/80 bg-gradient-to-br from-sky-50/90 via-white/95 to-indigo-50/80 p-4 shadow-xs">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-sky-800">
                  Pollachi Lab Highlights &amp; Amenities
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex h-full items-start gap-2.5 rounded-lg border border-slate-200/80 bg-white/95 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-sm">
                    <Cpu size={17} className="mt-0.5 shrink-0 text-sky-600" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold leading-snug text-slate-900">1:1 Hardware Benches</p>
                      <p className="mt-0.5 text-[11px] leading-snug text-slate-600">ARM kits, DSOs &amp; soldering stations</p>
                    </div>
                  </div>
                  <div className="flex h-full items-start gap-2.5 rounded-lg border border-slate-200/80 bg-white/95 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-rose-300 hover:shadow-sm">
                    <ShieldCheck size={17} className="mt-0.5 shrink-0 text-rose-600" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold leading-snug text-slate-900">Safe Women-Only Hub</p>
                      <p className="mt-0.5 text-[11px] leading-snug text-slate-600">Hostel guidance &amp; 24/7 security</p>
                    </div>
                  </div>
                  <div className="flex h-full items-start gap-2.5 rounded-lg border border-slate-200/80 bg-white/95 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-sm">
                    <Bus size={17} className="mt-0.5 shrink-0 text-emerald-600" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold leading-snug text-slate-900">Easy Highway Access</p>
                      <p className="mt-0.5 text-[11px] leading-snug text-slate-600">Opp. Sakthi Industrial Estate</p>
                    </div>
                  </div>
                  <div className="flex h-full items-start gap-2.5 rounded-lg border border-slate-200/80 bg-white/95 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-sm">
                    <Briefcase size={17} className="mt-0.5 shrink-0 text-violet-600" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold leading-snug text-slate-900">Interview Boardrooms</p>
                      <p className="mt-0.5 text-[11px] leading-snug text-slate-600">On-campus Tier-1 hiring drives</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Action Buttons Grouped Together */}
            <div className="mt-6 flex flex-col gap-3 border-t border-slate-200/80 pt-5">
              <a
                href="https://wa.me/918903244452"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp !mt-0"
              >
                <MessageCircle size={22} />
                <span>Chat on WhatsApp (8903244452)</span>
              </a>

              <a
                href={GMAP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary group"
                style={{ width: '100%', fontSize: '0.88rem' }}
              >
                <MapPin size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
                <span>Open in Google Maps ({CAMPUS_DMS})</span>
              </a>
            </div>
          </div>

          {/* Right Column: Embedded Map + Inquiry Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Google Map Embed */}
            <div
              className="glass-card"
              style={{
                padding: 0,
                overflow: 'hidden',
                borderRadius: 'var(--radius-md)',
                minHeight: '280px',
              }}
            >
              <div className="flex items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 py-2.5 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                  <MapPin size={14} className="text-emerald-600" />
                  Ace Academy &bull; Pollachi
                </span>
                <span className="font-mono text-[11px] font-medium text-sky-700">{CAMPUS_DMS}</span>
              </div>
              <iframe
                title="Ace Training & Placement Academy - Pollachi Campus Location"
                src={GMAP_EMBED_SRC}
                width="100%"
                height="260"
                style={{ border: 0, display: 'block' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Inquiry Form */}
            <div className="glass-card inquiry-form-card" id="contact">
              {submitResult ? (
                <div className="py-10 px-4 text-center">
                  {submitResult.delivered ? (
                    <CheckCircle2 size={56} className="mx-auto mb-4 text-emerald-500" />
                  ) : (
                    <AlertCircle size={56} className="mx-auto mb-4 text-amber-500" />
                  )}
                  <h4 className="mb-2 text-xl font-bold text-slate-900">
                    {submitResult.delivered ? 'Inquiry Sent to Admissions Team!' : 'Delivery Requires Activation / Retry'}
                  </h4>
                  <p className="mx-auto max-w-sm text-sm leading-relaxed text-slate-600">
                    {submitResult.delivered
                      ? `Your inquiry and attachment have been delivered to ${OFFICE_EMAIL}. Our academic advisor will connect with you shortly.`
                      : submitResult.message}
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                    {!submitResult.delivered && (
                      <button
                        type="button"
                        className="btn btn-primary"
                        style={{ padding: '9px 16px', fontSize: '0.85rem' }}
                        onClick={() => setSubmitResult(null)}
                      >
                        <RotateCcw size={15} /> Back &amp; Retry Submit
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn btn-secondary"
                      style={{ padding: '9px 16px', fontSize: '0.85rem' }}
                      onClick={() => {
                        setSubmitResult(null);
                        setFormData({
                          name: '',
                          phone: '',
                          email: '',
                          inquiryType: 'Admission & Batch Schedule',
                          message: ''
                        });
                      }}
                    >
                      Send Another Inquiry
                    </button>
                  </div>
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
                      placeholder="+91 89032 44452"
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

                  <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full disabled:opacity-70" style={{ marginTop: '8px' }}>
                    {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                    <span>{isSubmitting ? 'Sending to Office Email...' : 'Submit Inquiry to Pollachi Campus'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
