import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import MidSection from './sections/MidSection';
import Contact from './sections/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0c] text-[#f4f4f5] relative selection:bg-crimson-600/30 selection:text-crimson-200">
      {/* Sticky Editorial Navigation */}
      <Navbar />

      {/* Main Editorial Sections */}
      <main>
        <Hero />
        <Projects />
        <MidSection />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
