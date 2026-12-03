import React, { useState } from 'react';
import { Cpu, Radio, Terminal, Wrench, CheckCircle, LayoutGrid, Columns2, ArrowUpRight } from 'lucide-react';

export default function HardwareStack() {
  const [activeCategory, setActiveCategory] = useState('controllers');
  const [gridView, setGridView] = useState('auto'); // 'auto' | 'two-col'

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
    <section
      id="hardware-stack"
      className="section-padding relative bg-gradient-to-b from-sky-100/55 via-indigo-50/65 to-slate-50/75"
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <span className="badge badge-emerald animate-float-subtle">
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

        {/* Tab Controls + Grid Translate Layout Switcher */}
        <div className="mb-10 flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex flex-wrap justify-center gap-2.5">
            <button
              className={`btn transition-all duration-300 hover:-translate-y-0.5 ${activeCategory === 'controllers' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '10px 20px', fontSize: '0.88rem' }}
              onClick={() => setActiveCategory('controllers')}
            >
              <Cpu size={16} /> Microcontrollers
            </button>
            <button
              className={`btn transition-all duration-300 hover:-translate-y-0.5 ${activeCategory === 'protocols' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '10px 20px', fontSize: '0.88rem' }}
              onClick={() => setActiveCategory('protocols')}
            >
              <Radio size={16} /> Bus Protocols
            </button>
            <button
              className={`btn transition-all duration-300 hover:-translate-y-0.5 ${activeCategory === 'rtos' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '10px 20px', fontSize: '0.88rem' }}
              onClick={() => setActiveCategory('rtos')}
            >
              <Terminal size={16} /> RTOS &amp; Firmware
            </button>
            <button
              className={`btn transition-all duration-300 hover:-translate-y-0.5 ${activeCategory === 'benches' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '10px 20px', fontSize: '0.88rem' }}
              onClick={() => setActiveCategory('benches')}
            >
              <Wrench size={16} /> Lab Instrumentation
            </button>
          </div>

          {/* Grid Translate Layout Toggle */}
          <div className="inline-flex items-center gap-1 rounded-xl border border-sky-200/80 bg-white/85 p-1 shadow-sm backdrop-blur-md">
            <button
              type="button"
              onClick={() => setGridView('auto')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-300 ${
                gridView === 'auto'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-600 hover:translate-x-0.5 hover:bg-sky-50 hover:text-sky-700'
              }`}
              title="4-Column Adaptive Grid"
            >
              <LayoutGrid size={14} />
              <span>4-Col Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setGridView('two-col')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-300 ${
                gridView === 'two-col'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-600 hover:translate-x-0.5 hover:bg-sky-50 hover:text-sky-700'
              }`}
              title="2-Column Wide Grid"
            >
              <Columns2 size={14} />
              <span>2-Col Wide</span>
            </button>
          </div>
        </div>

        {/* Category Cards with Translate & Stagger Animations */}
        <div
          key={`${activeCategory}-${gridView}`}
          className={`grid gap-6 transition-all duration-500 ${
            gridView === 'two-col'
              ? 'grid-cols-1 md:grid-cols-2'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {categories[activeCategory].items.map((item, idx) => (
            <div
              key={item.name}
              style={{ animationDelay: `${idx * 75}ms` }}
              className="glass-card animate-grid-enter group relative flex flex-col justify-between p-6 transition-all duration-300 ease-out hover:-translate-y-2.5 hover:translate-x-0.5 hover:border-sky-400/60 hover:shadow-[0_22px_42px_-14px_rgba(14,165,233,0.3)]"
            >
              <div>
                <div className="mb-3 flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100/90 text-emerald-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110">
                      <CheckCircle size={17} />
                    </span>
                    <h4 className="text-[1.06rem] font-bold leading-snug text-slate-900 transition-colors duration-200 group-hover:text-sky-700">
                      {item.name}
                    </h4>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-slate-400 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-sky-600"
                  />
                </div>
                <p className="mb-4 text-sm leading-relaxed text-slate-600">
                  {item.spec}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {item.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="eligibility-tag transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800"
                  >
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
