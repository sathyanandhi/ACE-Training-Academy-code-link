import React from 'react';
import { Cpu, Users, Award, Briefcase, CheckCircle2, Zap } from 'lucide-react';

export default function WhyAce() {
  const pillars = [
    {
      id: 'hardware',
      title: '100% Real-Time Hardware Labs',
      description: 'Move beyond simulators. Work directly on industry-grade microcontrollers, ARM Cortex processors, and RTOS environments from day one.',
      icon: Cpu,
      iconClass: 'pillar-icon-cyan',
      badge: 'Hardware First',
      badgeClass: 'badge',
      highlights: [
        'ARM Cortex-M4 / STM32F4 & ESP32-S3 boards',
        'Physical Logic Analyzers & Digital Oscilloscopes',
        'Hardware protocol packet decoding (CAN, SPI, I2C)',
        'Real peripheral driver bring-up from scratch'
      ]
    },
    {
      id: 'mentorship',
      title: 'Mentorship by Industry Veterans',
      description: 'Learn directly from practicing embedded architects and firmware leads with 10+ years of R&D experience.',
      icon: Award,
      iconClass: 'pillar-icon-purple',
      badge: '10+ Yrs Experience',
      badgeClass: 'badge badge-purple',
      highlights: [
        'Weekly architectural code teardowns & reviews',
        'Production debugging strategies & hardware root cause analysis',
        'Real-world RTOS concurrency & race condition triage',
        'Career path guidance from Tier-1 senior leads'
      ]
    },
    {
      id: 'ecosystem',
      title: 'An All-Women Elite Ecosystem',
      description: 'Thrive in a focused, high-accountability peer group designed to accelerate women into high-paying core engineering roles.',
      icon: Users,
      iconClass: 'pillar-icon-rose',
      badge: 'Women in Core Tech',
      badgeClass: 'badge badge-rose',
      highlights: [
        'High-velocity peer programming & collaborative lab challenges',
        'Safe, empowering space to build deep technical confidence',
        'Strong alumni network across semiconductor & auto leaders',
        'Leadership workshops and technical communication mastery'
      ]
    },
    {
      id: 'placement',
      title: 'Dedicated Placement Cell',
      description: 'From mock technical boards to direct hiring drives with Tier-1 automotive, IoT, and semiconductor companies, we stay with you until you sign your offer letter.',
      icon: Briefcase,
      iconClass: 'pillar-icon-emerald',
      badge: 'Until You Sign',
      badgeClass: 'badge badge-emerald',
      highlights: [
        'Rigorous mock technical interviews & whiteboarding',
        'Portfolio reviews highlighting real Git repositories & board demos',
        'Direct campus hiring drives with Tier-1 engineering firms',
        'Salary negotiation coaching & offer evaluation assistance'
      ]
    }
  ];

  return (
    <section id="why-ace" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <span className="badge">
              <Zap size={14} />
              <span>Value Proposition</span>
            </span>
          </div>
          <h2>
            Why Choose ACE Embedded?
          </h2>
          <p>
            Traditional education stops at theory but the core electronics and embedded systems industry demands hands-on precision, yet traditional education stops at theory. ACE Embedded Training and Placement Academy bridges that gap exclusively for women engineers—combining deep-tech mastery with dedicated career placement.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="pillars-grid">
          {pillars.map((pillar) => {
            const IconComponent = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="glass-card pillar-card group transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-2xl"
              >
                <div>
                  <div className="mb-4 flex items-start justify-between">
                    <div className={`pillar-icon-box ${pillar.iconClass} transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110`}>
                      <IconComponent size={26} />
                    </div>
                    <span className={pillar.badgeClass}>{pillar.badge}</span>
                  </div>

                  <h3 className="transition-colors duration-200 group-hover:text-sky-700">{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>

                <ul className="pillar-feature-list mt-4 border-t border-slate-200/80 pt-4">
                  {pillar.highlights.map((highlight, index) => (
                    <li key={index} className="transition-transform duration-200 group-hover:translate-x-1">
                      <CheckCircle2 size={16} className="shrink-0 text-sky-500" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
