import React, { useState } from 'react';
import { X, Send, Download, Phone, CheckCircle2, Award, HelpCircle } from 'lucide-react';

/* 1. Application Modal */
export function ApplicationModal({ isOpen, onClose, onShowToast }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    branch: 'ECE (Electronics & Communication)',
    category: 'Final Year Student / Recent Graduate',
    passoutYear: '2025 / 2026',
    notes: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    const applicationDetails = [
      'ACE EMBEDDED TRAINING AND PLACEMENT ACADEMY',
      'Application for the Next Cohort',
      '',
      `Full Name: ${formData.name}`,
      `Email Address: ${formData.email}`,
      `Phone (WhatsApp): ${formData.phone}`,
      `Educational Degree and Branch: ${formData.branch}`,
      `Applicant Profile: ${formData.category}`,
      `Graduation Year: ${formData.passoutYear}`,
      '',
      'Learning Goals / Background:',
      formData.notes || 'Not provided',
      ''
    ].join('\n');

    const applicationFile = new Blob([applicationDetails], { type: 'text/plain;charset=utf-8' });
    const applicationUrl = URL.createObjectURL(applicationFile);
    const downloadLink = document.createElement('a');
    downloadLink.href = applicationUrl;
    downloadLink.download = `ACE-Application-${formData.name.trim().replace(/[^a-z0-9]+/gi, '-') || 'Applicant'}.txt`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    window.setTimeout(() => URL.revokeObjectURL(applicationUrl), 1000);

    const emailSubject = `New Application - ${formData.name}`;
    const emailBody = [
      'Hello Admissions Team,',
      '',
      'I am submitting my application to ACE Embedded Training and Placement Academy.',
      '',
      applicationDetails,
      'Please find my application details attached.',
      '',
      'Regards,',
      formData.name
    ].join('\n');

    window.location.href = `mailto:admissions@acetrainingpollachi.in?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

    onShowToast(`Application prepared, ${formData.name}. Your email window is opening and the application file was downloaded.`);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={18} />
        </button>

        <div style={{ marginBottom: '20px' }}>
          <span className="badge badge-rose" style={{ marginBottom: '8px' }}>Admissions Open</span>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#0f172a' }}>Apply for the Next Cohort</h3>
          <p style={{ color: '#475569', fontSize: '0.9rem', marginTop: '4px' }}>
            ACE Embedded Training and Placement Academy &bull; Pollachi Center of Excellence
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

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>Phone (WhatsApp) *</label>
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

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '16px' }}>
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
              style={{ minHeight: '75px' }}
            />
          </div>

          <div style={{ background: 'rgba(56, 189, 248, 0.08)', border: '1px solid rgba(56, 189, 248, 0.2)', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', fontSize: '0.82rem', color: '#334155' }}>
            &bull; Cohorts capped at 20 engineers. Next batch starts shortly at Pollachi Center.
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            <Send size={16} /> Submit Application
          </button>
        </form>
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

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onShowToast(`Career counseling session booked for ${name}! Our advisor will reach out.`);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={18} />
        </button>

        <div style={{ marginBottom: '20px' }}>
          <span className="badge badge-purple" style={{ marginBottom: '8px' }}>1-on-1 Guidance</span>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#0f172a' }}>Schedule Career Counseling</h3>
          <p style={{ color: '#475569', fontSize: '0.9rem', marginTop: '4px' }}>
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
              placeholder="+91 98422 XXXXX" 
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

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '12px' }}>
            <Phone size={16} /> Confirm Free Counseling Call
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

  if (!isOpen) return null;

  const handleDownload = (e) => {
    e.preventDefault();
    onShowToast(`Downloading Course Syllabus brochure for ${name}. Check your downloads!`);
    
    // Create a mock syllabus text download
    const element = document.createElement('a');
    const file = new Blob([
      `ACE EMBEDDED TRAINING AND PLACEMENT ACADEMY\nPollachi Center of Excellence\n\nCOURSE SYLLABUS: Real-Time Embedded Systems & Firmware\n` +
      `--------------------------------------------------\n` +
      `Module 1: Advanced Embedded C, Pointers, Memory Maps & MISRA-C\n` +
      `Module 2: ARM Cortex-M4 Architecture & Bare-Metal Driver Bring-up\n` +
      `Module 3: Communication Protocols (CAN 2.0B, SPI, I2C, UART, DMA)\n` +
      `Module 4: Real-Time Operating Systems (FreeRTOS Multitasking & Queues)\n` +
      `Module 5: Hardware Lab Instrument Mastery (Digital Oscilloscopes & Logic Analyzers)\n` +
      `Module 6: Automotive & IoT Capstone Project with Tier-1 Hiring Preparation\n\n` +
      `Admissions: +91 98422 12345 | admissions@acetraining.ac.in\n`
    ], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = "Ace_Academy_Course_Syllabus.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={18} />
        </button>

        <div style={{ marginBottom: '20px' }}>
          <span className="badge badge-emerald" style={{ marginBottom: '8px' }}>Official Brochure</span>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#0f172a' }}>Download Course Syllabus</h3>
          <p style={{ color: '#475569', fontSize: '0.9rem', marginTop: '4px' }}>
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
              placeholder="+91 98422 XXXXX" 
              className="form-control"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '12px' }}>
            <Download size={16} /> Download Comprehensive Syllabus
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

        <div style={{ marginBottom: '20px' }}>
          <span className="badge badge-purple" style={{ marginBottom: '8px' }}>
            <HelpCircle size={14} /> Diagnostic Test Preview
          </span>
          <h3 style={{ fontSize: '1.45rem', fontWeight: '800', color: '#0f172a' }}>
            45-Minute Diagnostic Assessment Preview
          </h3>
          <p style={{ color: '#475569', fontSize: '0.88rem', marginTop: '4px' }}>
            Here is a 3-question preview of the logical reasoning &amp; C fundamentals evaluated during Step 2 of admissions.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {sampleQuestions.map((q, idx) => (
            <div key={q.id} style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <p style={{ fontWeight: '600', color: '#0f172a', fontSize: '0.92rem', marginBottom: '10px' }}>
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
                      fontSize: '0.85rem',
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
            <div style={{ background: 'rgba(16, 185, 129, 0.12)', border: '1px solid #10b981', padding: '16px', borderRadius: '8px', textAlign: 'center' }}>
              <h4 style={{ color: '#34d399', fontSize: '1.1rem', marginBottom: '4px' }}>
                Result: You scored {score} / {sampleQuestions.length}!
              </h4>
              <p style={{ color: '#475569', fontSize: '0.85rem' }}>
                {score === 3 
                  ? "Outstanding grasp of embedded fundamentals! You are an ideal candidate for our core cohort."
                  : "Good effort! Our diagnostic test evaluates foundational thinking, and our faculty helps bridge any gaps."}
              </p>
            </div>
          ) : (
            <button className="btn btn-primary" onClick={calculateScore} style={{ marginTop: '10px' }}>
              Check Diagnostic Score
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
