import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import MidSection from './sections/MidSection';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-[#f4f4f5] relative selection:bg-crimson-600/30 selection:text-crimson-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-crimson-600 focus:text-white focus:text-xs focus:font-mono"
      >
        Skip to main content
      </a>

      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main id="main-content" className="no-print">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <About />
        <Projects />
        <Skills />
        <MidSection />
        <Contact onOpenResume={() => setResumeOpen(true)} />
      </main>

      <Footer />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
