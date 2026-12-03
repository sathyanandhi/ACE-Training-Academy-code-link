import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import WhyAce from './components/WhyAce';
import HardwareStack from './components/HardwareStack';
import Admissions from './components/Admissions';
import PollachiCampus from './components/PollachiCampus';
import FooterCTA from './components/FooterCTA';
import Footer from './components/Footer';
import { ApplicationModal, CounselingModal, BrochureModal, DiagnosticModal } from './components/Modals';
import Toast from './components/Toast';

  export default function App() {
    const [applyModalOpen, setApplyModalOpen] = useState(false);
    const [counselingModalOpen, setCounselingModalOpen] = useState(false);
    const [brochureModalOpen, setBrochureModalOpen] = useState(false);
    const [diagnosticModalOpen, setDiagnosticModalOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState(null);

    const showToast = (msg) => {
      setToastMessage(msg);
      setTimeout(() => {
        setToastMessage(null);
      }, 5000);
    };

    return (
        <div className="ace-app-wrapper relative isolate min-h-screen overflow-hidden bg-gradient-to-br from-sky-50 via-indigo-50/60 to-rose-50/40 text-slate-900">
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
            <div className="animate-aurora absolute -left-40 -top-24 size-[38rem] rounded-full bg-sky-300/30 blur-[120px]" />
            <div className="animate-aurora-delayed absolute -right-40 top-[24rem] size-[36rem] rounded-full bg-violet-300/25 blur-[120px]" />
            <div className="animate-aurora absolute bottom-[-8rem] left-1/4 size-[32rem] rounded-full bg-cyan-200/35 blur-[110px]" />
            <div className="animate-aurora-delayed absolute right-1/4 top-[58rem] size-[26rem] rounded-full bg-rose-200/25 blur-[100px]" />
          </div>
          <div className="relative z-10">
          {/* Navigation Header */}
          <Navbar
            onOpenApply={() => setApplyModalOpen(true)}
            onOpenCounseling={() => setCounselingModalOpen(true)}
          />

          {/* Main Content Sections */}
          <main>
            {/* Hero Section */}
            <Hero
              onOpenApply={() => setApplyModalOpen(true)}
              onOpenSyllabus={() => setBrochureModalOpen(true)}
            />

            {/* About Us (Our Mission & The Ace Standard) */}
            <AboutUs />

          {/* Why ACE Embedded (Value Proposition & 4 Pillars) */}
          <WhyAce />

          {/* Commercial Hardware & Lab Infrastructure */}
          <HardwareStack />

          {/* Admissions (Who Can Apply & 3-Step Process) */}
          <Admissions
            onOpenApply={() => setApplyModalOpen(true)}
            onOpenDiagnostic={() => setDiagnosticModalOpen(true)}
          />

          {/* Pollachi Campus & Contact Details */}
          <PollachiCampus
            onShowToast={showToast}
          />

          {/* Footer CTA */}
          <FooterCTA
            onOpenCounseling={() => setCounselingModalOpen(true)}
            onOpenBrochure={() => setBrochureModalOpen(true)}
          />
        </main>

        {/* Footer */}
        <Footer
          onOpenApply={() => setApplyModalOpen(true)}
          onOpenCounseling={() => setCounselingModalOpen(true)}
          onOpenBrochure={() => setBrochureModalOpen(true)}
        />

        {/* Interactive Modals */}
        <ApplicationModal
          isOpen={applyModalOpen}
          onClose={() => setApplyModalOpen(false)}
          onShowToast={showToast}
        />

        <CounselingModal
          isOpen={counselingModalOpen}
          onClose={() => setCounselingModalOpen(false)}
          onShowToast={showToast}
        />

        <BrochureModal
          isOpen={brochureModalOpen}
          onClose={() => setBrochureModalOpen(false)}
          onShowToast={showToast}
        />

        <DiagnosticModal
          isOpen={diagnosticModalOpen}
          onClose={() => setDiagnosticModalOpen(false)}
        />

        {/* Notification Toast */}
        <Toast
          message={toastMessage}
          onClose={() => setToastMessage(null)}
        />
          </div>
      </div >
  );
  }
