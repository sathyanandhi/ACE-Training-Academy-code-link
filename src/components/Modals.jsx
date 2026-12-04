import React, { useState } from 'react';
import { X, Send, Download, Phone, CheckCircle2, HelpCircle, AlertCircle, RotateCcw, Loader2 } from 'lucide-react';
import { OFFICE_EMAIL, downloadTextFile, sendToOfficeEmail } from '../utils/sendOfficeEmail';

/* 1. Application Modal */
export function ApplicationModal({ isOpen, onClose, onShowToast }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    branch: 'ECE (Electronics & Communication)',
    category: 'Final Year Student / Recent Graduate',
    passoutYear: '2026 (Final Year)',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);

  if (!isOpen) return null;

  const resetAndClose = () => {
    setSubmitResult(null);
    onClose();
  };

  const buildApplicationText = () => {
    const submittedAt = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });

    return [
      '================================================================',
      '   ACE EMBEDDED TRAINING AND PLACEMENT ACADEMY - POLLACHI',
      '   COHORT APPLICATION RECORD (ALL APPLICANT DETAILS)',
      '================================================================',
      `Submitted On               : ${submittedAt}`,
      `Office Recipient           : ${OFFICE_EMAIL}`,
      '',
      '--- APPLICANT INFORMATION ---',
      `Full Name                  : ${formData.name}`,
      `Phone (WhatsApp)           : ${formData.phone}`,
      `Email Address              : ${formData.email}`,
      `Educational Degree/Branch  : ${formData.branch}`,
      `Applicant Profile Category : ${formData.category}`,
      `Graduation Year            : ${formData.passoutYear}`,
      '',
      '--- SPECIFIC LEARNING GOALS / BACKGROUND ---',
      formData.notes.trim() || 'Not provided',
      '',
      '================================================================',
      'Ace Training & Placement Academy (ATP)',
      '85 K-7 Puram, Sakthi Industrial Estate (Opp),',
      'Udumalpet Road, Pollachi 642003, Tamil Nadu, India',
      '================================================================',
      ''
    ].join('\n');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    const applicationText = buildApplicationText();
    const fileName = `ACE-Application-${formData.name.trim().replace(/[^a-z0-9]+/gi, '-') || 'Applicant'}.txt`;
    const subject = `New Cohort Application - ${formData.name}`;

    const result = await sendToOfficeEmail({
      subject,
      replyTo: formData.email,
      fields: {
        'Form Type': 'Cohort Application',
        'Full Name': formData.name,
        'Phone (WhatsApp)': formData.phone,
        'Email Address': formData.email,
        'Degree & Branch': formData.branch,
        'Applicant Profile': formData.category,
        'Graduation Year': formData.passoutYear,
        'Learning Goals': formData.notes.trim() || 'Not provided'
      },
      attachmentName: fileName,
      attachmentContent: applicationText
    });

    setIsSubmitting(false);
    setSubmitResult({
      ...result,
      applicantName: formData.name,
      fileName,
      applicationText
    });

    if (result.delivered) {
      onShowToast(`Application & attachment (${fileName}) sent directly to ${OFFICE_EMAIL}.`);
    } else {
      onShowToast(result.message);
    }
  };

  return (
    <div className="modal-overlay" onClick={resetAndClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={resetAndClose} aria-label="Close modal">
          <X size={18} />
        </button>

        {submitResult ? (
          <div className="py-3 text-center">
            <div
              className={`mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full ${
                submitResult.delivered ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
              }`}
            >
              {submitResult.delivered ? <CheckCircle2 size={32} /> : <AlertCircle size={32} />}
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">
              {submitResult.delivered ? 'Application Sent to Admissions Team!' : 'Delivery Requires Activation / Retry'}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
              {submitResult.delivered ? (
                <>
                  Thank you, <strong>{submitResult.applicantName}</strong>. Your application and complete-details attachment (
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">{submitResult.fileName}</code>
                  ) have been sent directly to <strong className="text-sky-700">{OFFICE_EMAIL}</strong>.
                </>
              ) : (
                submitResult.message
              )}
            </p>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 text-left text-xs text-slate-700">
              <p className="mb-1.5 font-bold uppercase tracking-wide text-slate-500">
                Attached Record Preview ({submitResult.fileName})
              </p>
              <pre className="max-h-40 overflow-y-auto whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-slate-700">
                {submitResult.applicationText}
              </pre>
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              {!submitResult.delivered && (
                <>
                  <button
                    type="button"
                    className="btn btn-primary"
                    style={{ padding: '10px 18px', fontSize: '0.88rem' }}
                    onClick={() => setSubmitResult(null)}
                  >
                    <RotateCcw size={16} /> Back &amp; Retry Submit
                  </button>
                </>
              )}
              <button
                type="button"
                className="btn btn-secondary"
                style={{ padding: '10px 18px', fontSize: '0.88rem' }}
                onClick={() => downloadTextFile(submitResult.fileName, submitResult.applicationText)}
              >
                <Download size={16} /> Download Copy (.txt)
              </button>
              <button
                type="button"
                className="btn btn-primary"
                style={{ padding: '10px 18px', fontSize: '0.88rem' }}
                onClick={resetAndClose}
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: '14px' }}>
              <span className="badge badge-rose" style={{ marginBottom: '6px' }}>Admissions Open</span>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#0f172a' }}>Apply for the Next Cohort</h3>
              <p style={{ color: '#475569', fontSize: '0.86rem', marginTop: '2px' }}>
                ACE Embedded Training &amp; Placement Academy &bull; Sent to {OFFICE_EMAIL}
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  className="form-control"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="form-group">
                  <label>Phone (WhatsApp) *</label>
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
                  <label>Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="your.email@example.com"
                    className="form-control"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Educational Degree &amp; Branch *</label>
                <select
                  className="form-control"
                  value={formData.branch}
                  onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                >
                  <option value="ECE (Electronics & Communication)">ECE (Electronics &amp; Communication)</option>
                  <option value="EEE (Electrical & Electronics)">EEE (Electrical &amp; Electronics)</option>
                  <option value="E&I (Electronics & Instrumentation)">E&amp;I (Electronics &amp; Instrumentation)</option>
                  <option value="Mechatronics Engineering">Mechatronics Engineering</option>
                  <option value="Computer Science / IT">Computer Science / IT</option>
                  <option value="Other Core Engineering">Other Core Engineering</option>
                </select>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1.22fr_0.78fr]">
                <div className="form-group">
                  <label>Applicant Profile Category *</label>
                  <select
                    className="form-control"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option value="Final Year Student / Recent Graduate">Final Year Student / Recent Graduate</option>
                    <option value="Transitioning from IT/Support to Core">Transitioning from IT/Support to Core</option>
                    <option value="Returning After Career Break">Returning After Career Break</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Graduation Year</label>
                  <select
                    className="form-control"
                    value={formData.passoutYear}
                    onChange={(e) => setFormData({ ...formData, passoutYear: e.target.value })}
                  >
                    <option value="2026 (Final Year)">2026 (Final Year)</option>
                    <option value="2025 (Fresh Grad)">2025 (Fresh Grad)</option>
                    <option value="2024">2024</option>
                    <option value="2023 or earlier">2023 or earlier</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Specific Learning Goals or Background (Optional)</label>
                <textarea
                  placeholder="Tell us what you want to achieve or your favorite hardware topics..."
                  className="form-control"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>

              <div className="mb-4 rounded-lg border border-sky-200/80 bg-sky-50/80 px-3.5 py-2.5 text-xs text-slate-700">
                &bull; Cohorts capped at 20 engineers. Applications are sent directly to{' '}
                <strong className="text-sky-800">{OFFICE_EMAIL}</strong>.
              </div>

              <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full disabled:opacity-70">
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Sending to Office Email...
                  </>
                ) : (
                  <>
                    <Send size={16} /> Submit Application
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

/* 2. Counseling Modal */
export function CounselingModal({ isOpen, onClose, onShowToast }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [mode, setMode] = useState('Online Google Meet Call');
  const [timePref, setTimePref] = useState('Morning (10:00 AM - 1:00 PM)');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    const counselingText = `ACE EMBEDDED - CAREER COUNSELING REQUEST\n\nFull Name: ${name}\nPhone / WhatsApp: ${phone}\nCounseling Mode: ${mode}\nPreferred Time Slot: ${timePref}\n`;

    const result = await sendToOfficeEmail({
      subject: `Free Counseling Request - ${name}`,
      fields: {
        'Form Type': 'Career Counseling Booking',
        'Full Name': name,
        'Phone / WhatsApp': phone,
        'Counseling Mode': mode,
        'Preferred Slot': timePref
      },
      attachmentName: `ACE-Counseling-${name.trim().replace(/[^a-z0-9]+/gi, '-') || 'Applicant'}.txt`,
      attachmentContent: counselingText
    });

    setIsSubmitting(false);
    onShowToast(
      result.delivered
        ? `Counseling request sent to ${OFFICE_EMAIL}! Our advisor will reach out to ${name}.`
        : result.message
    );
    if (result.delivered) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={18} />
        </button>

        <div style={{ marginBottom: '16px' }}>
          <span className="badge badge-purple" style={{ marginBottom: '8px' }}>1-on-1 Guidance</span>
          <h3 style={{ fontSize: '1.45rem', fontWeight: '800', color: '#0f172a' }}>Schedule Career Counseling</h3>
          <p style={{ color: '#475569', fontSize: '0.88rem', marginTop: '4px' }}>
            Speak directly with a senior firmware mentor or academic advisor at ACE Embedded Training and Placement Academy.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              required
              placeholder="Your name"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Phone / WhatsApp *</label>
            <input
              type="tel"
              required
              placeholder="+91 89032 44452"
              className="form-control"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Counseling Mode</label>
            <select className="form-control" value={mode} onChange={(e) => setMode(e.target.value)}>
              <option value="Online Google Meet Call">Online 1-on-1 Video Call</option>
              <option value="Phone Call">Direct Phone Call</option>
              <option value="In-Person at Pollachi Campus">In-Person Visit at Pollachi Campus</option>
            </select>
          </div>

          <div className="form-group">
            <label>Preferred Time Slot</label>
            <select className="form-control" value={timePref} onChange={(e) => setTimePref(e.target.value)}>
              <option value="Morning (10:00 AM - 1:00 PM)">Morning (10:00 AM &ndash; 1:00 PM)</option>
              <option value="Afternoon (2:00 PM - 5:00 PM)">Afternoon (2:00 PM &ndash; 5:00 PM)</option>
              <option value="Evening (5:00 PM - 7:30 PM)">Evening (5:00 PM &ndash; 7:30 PM)</option>
            </select>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full" style={{ marginTop: '8px' }}>
            {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : <Phone size={16} />}
            <span>{isSubmitting ? 'Sending Request...' : 'Confirm Free Counseling Call'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}

/* 3. Brochure / Syllabus Modal */
export function BrochureModal({ isOpen, onClose, onShowToast }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleDownload = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    const brochureLeadText = `ACE EMBEDDED - BROCHURE & SYLLABUS REQUEST\n\nFull Name: ${name}\nEmail Address: ${email}\nPhone: ${phone}\n`;

    await sendToOfficeEmail({
      subject: `Brochure Download Lead - ${name}`,
      replyTo: email,
      fields: {
        'Form Type': 'Course Syllabus Download',
        'Full Name': name,
        'Email Address': email,
        'Phone': phone
      },
      attachmentName: `ACE-Brochure-Request-${name.trim().replace(/[^a-z0-9]+/gi, '-') || 'Lead'}.txt`,
      attachmentContent: brochureLeadText
    });

    setIsSubmitting(false);
    onShowToast(`Downloading Course Syllabus brochure for ${name}. Check your downloads!`);

    downloadTextFile(
      'Ace_Academy_Course_Syllabus.txt',
      `ACE EMBEDDED TRAINING AND PLACEMENT ACADEMY\n` +
        `85 K-7 Puram, Sakthi Industrial Estate (Opp), Udumalpet Road, Pollachi 642003, TN, India\n\n` +
        `COURSE SYLLABUS: Real-Time Embedded Systems & Firmware\n` +
        `--------------------------------------------------\n` +
        `Module 1: Advanced Embedded C, Pointers, Memory Maps & MISRA-C\n` +
        `Module 2: ARM Cortex-M4 Architecture & Bare-Metal Driver Bring-up\n` +
        `Module 3: Communication Protocols (CAN 2.0B, SPI, I2C, UART, DMA)\n` +
        `Module 4: Real-Time Operating Systems (FreeRTOS Multitasking & Queues)\n` +
        `Module 5: Hardware Lab Instrument Mastery (Digital Oscilloscopes & Logic Analyzers)\n` +
        `Module 6: Automotive & IoT Capstone Project with Tier-1 Hiring Preparation\n\n` +
        `Admissions: 8903244452 • 9952418496 | ${OFFICE_EMAIL}\n`
    );
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={18} />
        </button>

        <div style={{ marginBottom: '16px' }}>
          <span className="badge badge-emerald" style={{ marginBottom: '8px' }}>Official Brochure</span>
          <h3 style={{ fontSize: '1.45rem', fontWeight: '800', color: '#0f172a' }}>Download Course Syllabus</h3>
          <p style={{ color: '#475569', fontSize: '0.88rem', marginTop: '4px' }}>
            Get the full module breakdown, hardware kit details, and placement hiring partners.
          </p>
        </div>

        <form onSubmit={handleDownload}>
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              required
              placeholder="Your name"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Email Address *</label>
            <input
              type="email"
              required
              placeholder="name@example.com"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Phone Number *</label>
            <input
              type="tel"
              required
              placeholder="+91 89032 44452"
              className="form-control"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full" style={{ marginTop: '8px' }}>
            {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
            <span>{isSubmitting ? 'Preparing Download...' : 'Download Comprehensive Syllabus'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}

/* 4. Diagnostic Assessment Modal */
export function DiagnosticModal({ isOpen, onClose }) {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [score, setScore] = useState(null);

  if (!isOpen) return null;

  const sampleQuestions = [
    {
      id: 1,
      q: "What does the 'volatile' keyword signify in Embedded C?",
      options: [
        "The variable can only be accessed by one thread",
        "Tells compiler the variable value may change unexpectedly (e.g. hardware register or ISR)",
        "Forces the variable into internal flash ROM memory",
        "Prevents the pointer from being dereferenced"
      ],
      correct: 1
    },
    {
      id: 2,
      q: "In an ARM Cortex-M processor, which register stores the return address during a function call (BL)?",
      options: ["R13 (SP)", "R14 (LR - Link Register)", "R15 (PC)", "R0 (Return Value)"],
      correct: 1
    },
    {
      id: 3,
      q: "Which communication protocol utilizes differential signaling for superior noise immunity in automotive?",
      options: ["I2C Bus", "SPI Bus", "CAN Bus (Controller Area Network)", "Standard UART"],
      correct: 2
    }
  ];

  const handleSelect = (qId, optionIdx) => {
    setSelectedAnswers({ ...selectedAnswers, [qId]: optionIdx });
  };

  const calculateScore = () => {
    let s = 0;
    sampleQuestions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correct) s++;
    });
    setScore(s);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" style={{ maxWidth: '640px' }} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={18} />
        </button>

        <div style={{ marginBottom: '16px' }}>
          <span className="badge badge-purple" style={{ marginBottom: '8px' }}>
            <HelpCircle size={14} /> Diagnostic Test Preview
          </span>
          <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#0f172a' }}>
            45-Minute Diagnostic Assessment Preview
          </h3>
          <p style={{ color: '#475569', fontSize: '0.88rem', marginTop: '4px' }}>
            Here is a 3-question preview of the logical reasoning &amp; C fundamentals evaluated during Step 2 of admissions.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {sampleQuestions.map((q, idx) => (
            <div key={q.id} style={{ background: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <p style={{ fontWeight: '600', color: '#0f172a', fontSize: '0.9rem', marginBottom: '10px' }}>
                {idx + 1}. {q.q}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {q.options.map((opt, oIdx) => (
                  <label
                    key={oIdx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '8px 12px',
                      borderRadius: '6px',
                      background: selectedAnswers[q.id] === oIdx ? 'rgba(14, 165, 233, 0.1)' : '#ffffff',
                      border: selectedAnswers[q.id] === oIdx ? '1px solid #0284c7' : '1px solid #e2e8f0',
                      cursor: 'pointer',
                      fontSize: '0.84rem',
                      color: selectedAnswers[q.id] === oIdx ? '#0369a1' : '#334155'
                    }}
                  >
                    <input
                      type="radio"
                      name={`q_${q.id}`}
                      checked={selectedAnswers[q.id] === oIdx}
                      onChange={() => handleSelect(q.id, oIdx)}
                      style={{ accentColor: '#0ea5e9' }}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}

          {score !== null ? (
            <div style={{ background: 'rgba(16, 185, 129, 0.12)', border: '1px solid #10b981', padding: '14px', borderRadius: '8px', textAlign: 'center' }}>
              <h4 style={{ color: '#047857', fontSize: '1.05rem', marginBottom: '4px' }}>
                Result: You scored {score} / {sampleQuestions.length}!
              </h4>
              <p style={{ color: '#475569', fontSize: '0.85rem' }}>
                {score === 3
                  ? "Outstanding grasp of embedded fundamentals! You are an ideal candidate for our core cohort."
                  : "Good effort! Our diagnostic test evaluates foundational thinking, and our faculty helps bridge any gaps."}
              </p>
            </div>
          ) : (
            <button className="btn btn-primary" onClick={calculateScore} style={{ marginTop: '6px' }}>
              Check Diagnostic Score
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
