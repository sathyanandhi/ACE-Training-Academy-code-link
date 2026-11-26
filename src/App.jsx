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
    <div className="ace-app-wrapper">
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

        {/* Why Ace Academy (Value Proposition & 4 Pillars) */}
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
  );
}
