import React, { useEffect, useState } from 'react';
import { Sparkles, Download, ArrowRight, Terminal, ChevronLeft, ChevronRight, Cpu, Users, Microchip } from 'lucide-react';

const EMBEDDED_SLIDES = [
  {
    id: 'lab',
    image: '/carousel/lab-oscilloscope.jpg',
    alt: 'Real-Time Embedded Systems Lab with digital oscilloscopes and soldering stations',
    badge: '100% Real-Time Hardware Labs',
    badgeClass: 'badge',
    icon: Cpu,
    title: 'Industry-Grade Test Benches',
    description: 'Mixed-signal oscilloscopes, programmable power supplies, and precision SMD soldering stations at every seat.'
  },
  {
    id: 'stm32',
    image: '/carousel/stm32-board.jpg',
    alt: 'Hands-on debugging on an STM32 ARM Cortex microcontroller development board',
    badge: 'ARM Cortex-M & Bare Metal',
    badgeClass: 'badge badge-emerald',
    icon: Microchip,
    title: 'Hardware-Software Bring-Up',
    description: 'Write register-level drivers, probe CAN/SPI/I2C buses, and debug live firmware directly on silicon.'
  },
  {
    id: 'women',
    image: '/carousel/women-engineers.jpg',
    alt: 'Women embedded systems engineers collaborating around an electronics workbench',
    badge: 'All-Women Elite Cohort',
    badgeClass: 'badge badge-rose',
    icon: Users,
    title: 'Collaborative R&D Mentorship',
    description: 'Thrive in capped 20-seat cohorts with 1-on-1 hardware reviews led by practicing firmware architects.'
  }
];

const TOTAL_SLIDES = EMBEDDED_SLIDES.length + 1;

export default function Hero({ onOpenApply, onOpenSyllabus }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % TOTAL_SLIDES);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const showPreviousSlide = () => setActiveSlide((current) => (current - 1 + TOTAL_SLIDES) % TOTAL_SLIDES);
  const showNextSlide = () => setActiveSlide((current) => (current + 1) % TOTAL_SLIDES);

  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-grid grid lg:grid-cols-[1.12fr_0.88fr] lg:gap-12 lg:items-center">
          {/* Left Column: Headlines & CTAs */}
          <div className="hero-content">
            <div className="badge badge-rose animate-float-subtle" style={{ marginBottom: '18px' }}>
              <Sparkles size={14} />
              <span>India’s Premier All-Women Elite Academy</span>
            </div>

            <h1 className="hero-headline">
              Engineering Tomorrow’s Leaders in <span className="gradient-text">Real-Time Embedded Systems.</span>
            </h1>

            <p className="hero-subheadline">
              India’s premier all-women elite training and placement academy. Master hardware-software integration through live, industry-led mentorship and launch your core engineering career.
            </p>

            <div className="hero-cta-group">
              <button className="btn btn-primary group" onClick={onOpenApply}>
                <span>Apply for the Next Cohort</span>
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button className="btn btn-secondary group" onClick={onOpenSyllabus}>
                <Download size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
                <span>Download Course Syllabus</span>
              </button>
            </div>

            {/* Metrics Bar */}
            <div className="hero-metrics-bar">
              <div className="metric-item">
                <h4>100%</h4>
                <p>Real-Time Hardware Labs</p>
              </div>
              <div className="metric-item">
                <h4>1-on-1</h4>
                <p>Hardware Debugging</p>
              </div>
              <div className="metric-item">
                <h4>10+ Yrs</h4>
                <p>R&amp;D Veteran Mentors</p>
              </div>
              <div className="metric-item">
                <h4>Tier-1</h4>
                <p>Core Placement Drives</p>
              </div>
            </div>
          </div>

          {/* Right Column: Embedded Systems Photo & Telemetry Carousel */}
          <div
            className="hero-carousel relative w-full"
            aria-label="ACE Embedded Lab Highlights Carousel"
            aria-live="polite"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Slide Counter Pill */}
            <div className="pointer-events-none absolute right-4 top-4 z-10 flex items-center gap-2 rounded-full border border-white/25 bg-slate-900/75 px-3 py-1 font-mono text-xs font-semibold text-sky-200 backdrop-blur-md">
              <span className="pulse-led" />
              <span>{`0${activeSlide + 1} / 0${TOTAL_SLIDES}`}</span>
            </div>

            <div className="hero-carousel-track">
              {EMBEDDED_SLIDES.map((slide, idx) => {
                const IconComponent = slide.icon;
                return (
                  <div key={slide.id} className={`hero-carousel-slide ${activeSlide === idx ? 'is-active' : ''}`}>
                    <article className="hero-image-card group transition-shadow duration-300 hover:shadow-2xl">
                      <img src={slide.image} alt={slide.alt} />
                      <div className="hero-image-overlay">
                        <span className={slide.badgeClass}>
                          <IconComponent size={14} />
                          <span>{slide.badge}</span>
                        </span>
                        <h3>{slide.title}</h3>
                        <p>{slide.description}</p>
                      </div>
                    </article>
                  </div>
                );
              })}

              {/* Slide 4: Live STM32 FreeRTOS Telemetry Console */}
              <div className={`hero-carousel-slide ${activeSlide === 3 ? 'is-active' : ''}`}>
                <div className="tech-sim-card" style={{ minHeight: '360px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div className="sim-header">
                    <div className="sim-window-controls">
                      <span className="sim-dot red"></span>
                      <span className="sim-dot yellow"></span>
                      <span className="sim-dot green"></span>
                    </div>
                    <div className="sim-title">
                      <Terminal size={14} />
                      <span>STM32F407_FreeRTOS_Kernel.c</span>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <span className="badge" style={{ padding: '3px 8px', fontSize: '0.72rem' }}>ARM Cortex-M4</span>
                    </div>
                  </div>

                  <div className="sim-body" style={{ flex: 1 }}>
                    <div className="code-line">
                      <span className="code-num">01</span>
                      <span className="code-text"><span className="code-comment">// Ace Real-Time RTOS Sensor Pipeline</span></span>
                    </div>
                    <div className="code-line">
                      <span className="code-num">02</span>
                      <span className="code-text"><span className="code-keyword">void</span> <span className="code-func">vCANTelemetryTask</span>(<span className="code-type">void</span> *pvParams) &#123;</span>
                    </div>
                    <div className="code-line">
                      <span className="code-num">03</span>
                      <span className="code-text">&nbsp;&nbsp;<span className="code-type">CAN_TxHeaderTypeDef</span> TxHeader;</span>
                    </div>
                    <div className="code-line">
                      <span className="code-num">04</span>
                      <span className="code-text">&nbsp;&nbsp;<span className="code-keyword">for</span>(;;) &#123;</span>
                    </div>
                    <div className="code-line">
                      <span className="code-num">05</span>
                      <span className="code-text">&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-func">HAL_GPIO_TogglePin</span>(GPIOD, LED_GREEN_PIN);</span>
                    </div>
                    <div className="code-line">
                      <span className="code-num">06</span>
                      <span className="code-text">&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-func">vTaskDelay</span>(<span className="code-func">pdMS_TO_TICKS</span>(10)); <span className="code-comment">// 100Hz</span></span>
                    </div>
                    <div className="code-line">
                      <span className="code-num">07</span>
                      <span className="code-text">&nbsp;&nbsp;&#125;</span>
                    </div>
                    <div className="code-line">
                      <span className="code-num">08</span>
                      <span className="code-text">&#125;</span>
                    </div>
                  </div>

                  {/* Hardware Telemetry Strip */}
                  <div className="sim-telemetry">
                    <div className="telemetry-status">
                      <span className="pulse-led"></span>
                      <span>SWD Debugger Connected &bull; 168 MHz Clock</span>
                    </div>
                    <div style={{ display: 'flex', gap: '12px', fontSize: '0.75rem', color: '#94a3b8' }}>
                      <span>CAN Bus: <strong style={{ color: '#38bdf8' }}>Active</strong></span>
                      <span>Stack: <strong style={{ color: '#34d399' }}>Healthy</strong></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button className="hero-carousel-arrow hero-carousel-prev" type="button" onClick={showPreviousSlide} aria-label="Previous slide">
              <ChevronLeft size={20} />
            </button>
            <button className="hero-carousel-arrow hero-carousel-next" type="button" onClick={showNextSlide} aria-label="Next slide">
              <ChevronRight size={20} />
            </button>

            <div className="hero-carousel-dots" role="tablist" aria-label="Choose embedded lab highlight">
              {[0, 1, 2, 3].map((slide) => (
                <button
                  key={slide}
                  type="button"
                  role="tab"
                  aria-selected={activeSlide === slide}
                  aria-label={`Show slide ${slide + 1}`}
                  className={activeSlide === slide ? 'is-active' : ''}
                  onClick={() => setActiveSlide(slide)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
