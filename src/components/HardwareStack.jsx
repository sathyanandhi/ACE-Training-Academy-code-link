import React, { useState } from 'react';
import { Cpu, Radio, Terminal, Wrench, CheckCircle } from 'lucide-react';

export default function HardwareStack() {
  const [activeCategory, setActiveCategory] = useState('controllers');

  const categories = {
    controllers: {
      title: 'Target Silicon & Microcontrollers',
      items: [
        { name: 'STM32F4 / ARM Cortex-M4', spec: '168MHz, Hardware FPU, DSP Instructions', tags: ['STMicroelectronics', 'HAL / LL Drivers'] },
        { name: 'ESP32-S3 Dual-Core Xtensa', spec: '240MHz, Wi-Fi & BLE 5.0, Vector Extensions', tags: ['Espressif', 'ESP-IDF FreeRTOS'] },
        { name: 'NXP S32K Automotive MCU', spec: 'Automotive Grade ASIL-B Safety Architecture', tags: ['Automotive', 'CAN-FD'] },
        { name: 'RP2040 Dual ARM Cortex-M0+', spec: 'Programmable I/O (PIO), Custom State Machines', tags: ['Raspberry Pi Silicon', 'Bare Metal'] }
      ]
    },
    protocols: {
      title: 'Industrial & Automotive Protocols',
      items: [
        { name: 'Controller Area Network (CAN)', spec: 'CAN 2.0B & ISO 11898-2 Transceiver Interfacing', tags: ['Automotive Standard', 'Diff Signaling'] },
        { name: 'SPI (Serial Peripheral Interface)', spec: 'High-speed master-slave up to 50 Mbps clocking', tags: ['Flash Memory', 'OLED / TFT'] },
        { name: 'I2C Multi-Master Bus', spec: 'Clock stretching, 7-bit/10-bit addressing, pullup sizing', tags: ['IMU Sensors', 'RTC Clock'] },
        { name: 'UART / RS-485', spec: 'Interrupt-driven circular FIFO buffers & DMA transfer', tags: ['Telemetry', 'Industrial Modbus'] }
      ]
    },
    rtos: {
      title: 'Real-Time Operating Systems & Tools',
      items: [
        { name: 'FreeRTOS Kernel v10.x', spec: 'Preemptive scheduler, Semaphores, Mutexes & Queues', tags: ['Task Slicing', 'Deadlock Prevention'] },
        { name: 'Embedded C & MISRA-C:2012', spec: 'Clean memory-safe pointer arithmetic & bit masking', tags: ['Core Standard', 'Firmware Guidelines'] },
        { name: 'GCC ARM Toolchain & Make/CMake', spec: 'Linker scripts, memory sections (.text, .data, .bss)', tags: ['Tooling', 'Compilation Pipeline'] },
        { name: 'Embedded Linux & Yocto Basics', spec: 'Kernel configuration, device trees, rootfs', tags: ['SoC Platform', 'Edge AI'] }
      ]
    },
    benches: {
      title: '1-on-1 Hardware Lab Test Bench',
      items: [
        { name: '4-Channel Mixed Signal Oscilloscopes', spec: 'Digital waveform analysis, rise times & jitter capture', tags: ['Signal Integrity', 'Physical Probing'] },
        { name: '16-Channel 500MS/s Logic Analyzers', spec: 'Real-time protocol decoding of CAN, SPI, I2C traces', tags: ['Packet Sniffing', 'Timing Verification'] },
        { name: 'ST-LINK V2 / J-Link SWD Debuggers', spec: 'Hardware breakpoints, register step-over & memory dump', tags: ['Live Silicon Debug', 'SWD / JTAG'] },
        { name: 'Precision SMD Soldering & Rework Stations', spec: 'Surface mount component placement & board rework', tags: ['Prototyping', 'Circuit Assembly'] }
      ]
    }
  };

  return (
    <section id="hardware-stack" className="section-padding" style={{ background: 'rgba(7, 11, 20, 0.4)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <span className="badge badge-emerald">
              <Cpu size={14} />
              <span>Hands-On Engineering</span>
            </span>
          </div>
          <h2>
            Commercial-Grade <span className="gradient-text">Hardware &amp; Firmware Stack</span>
          </h2>
          <p>
            You won’t learn on toys or toy simulators. Our students build firmware that directly interacts with real silicon, physical buses, and production instrumentation.
          </p>
        </div>

        {/* Tab Controls */}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '40px' }}>
          <button
            className={`btn ${activeCategory === 'controllers' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '10px 20px', fontSize: '0.88rem' }}
            onClick={() => setActiveCategory('controllers')}
          >
            <Cpu size={16} /> Microcontrollers
          </button>
          <button
            className={`btn ${activeCategory === 'protocols' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '10px 20px', fontSize: '0.88rem' }}
            onClick={() => setActiveCategory('protocols')}
          >
            <Radio size={16} /> Bus Protocols
          </button>
          <button
            className={`btn ${activeCategory === 'rtos' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '10px 20px', fontSize: '0.88rem' }}
            onClick={() => setActiveCategory('rtos')}
          >
            <Terminal size={16} /> RTOS &amp; Firmware
          </button>
          <button
            className={`btn ${activeCategory === 'benches' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '10px 20px', fontSize: '0.88rem' }}
            onClick={() => setActiveCategory('benches')}
          >
            <Wrench size={16} /> Lab Instrumentation
          </button>
        </div>

        {/* Category Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '22px' }}>
          {categories[activeCategory].items.map((item, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <CheckCircle size={18} style={{ color: '#10b981' }} />
                <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#fff' }}>{item.name}</h4>
              </div>
              <p style={{ fontSize: '0.88rem', color: '#94a3b8', marginBottom: '16px', lineHeight: '1.5' }}>
                {item.spec}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {item.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="eligibility-tag" style={{ background: 'rgba(14, 165, 233, 0.08)', borderColor: 'rgba(56, 189, 248, 0.2)' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
