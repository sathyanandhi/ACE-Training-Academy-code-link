import React, { useState } from 'react';
import { Sparkles, Download, ArrowRight, Play, Terminal, Activity, Layers, Award } from 'lucide-react';

export default function Hero({ onOpenApply, onOpenSyllabus }) {
  const [activeTab, setActiveTab] = useState('freertos');

  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Headlines & CTAs */}
          <div className="hero-content">
            <div className="badge badge-rose" style={{ marginBottom: '18px' }}>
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
              <button className="btn btn-primary" onClick={onOpenApply}>
                <span>Apply for the Next Cohort</span>
                <ArrowRight size={18} />
              </button>

              <button className="btn btn-secondary" onClick={onOpenSyllabus}>
                <Download size={18} />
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

          {/* Right Column: Interactive Embedded Lab Visualizer */}
          <div className="tech-sim-card">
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

            <div className="sim-body">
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
    </section>
  );
}
