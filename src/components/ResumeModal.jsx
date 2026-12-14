import React, { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import {
  activitiesData,
  educationData,
  personalInfo,
  selectedProjects,
  skillCategories,
} from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="print-resume relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#111114] p-6 sm:p-10 text-left shadow-2xl"
      >
        {/* Top Action Bar */}
        <div className="no-print flex items-center justify-between gap-4 pb-4 mb-6 border-b border-white/10">
          <span className="text-xs font-mono uppercase tracking-wider text-crimson-400 font-semibold">
            Technical Resume Preview
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 min-h-[38px] rounded-lg text-xs font-mono font-bold uppercase bg-crimson-600 hover:bg-crimson-500 text-white transition-colors"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-2 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg bg-[#1a1a22] border border-white/10 text-zinc-300 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Resume Content */}
        <div className="space-y-6">
          <header className="border-b border-white/10 pb-5">
            <h2 id="resume-modal-title" className="font-display text-4xl text-white tracking-tight">
              {personalInfo.name.toUpperCase()}
            </h2>
            <p className="text-xs font-mono text-crimson-400 font-semibold uppercase tracking-wider mt-1">
              {personalInfo.role} • {personalInfo.educationSummary}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs font-mono text-zinc-300">
              <span>{personalInfo.socials.email}</span>
              <span>•</span>
              <span>github.com/{personalInfo.socials.githubUsername}</span>
              <span>•</span>
              <span>linkedin.com/in/naveen-parjapat-60a956377</span>
              <span>•</span>
              <span>{personalInfo.location}</span>
            </div>
          </header>

          {/* Education */}
          <section>
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-crimson-400 border-b border-white/10 pb-1 mb-3">
              Education
            </h3>
            {educationData.map((edu, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex flex-wrap justify-between gap-2 text-xs font-bold text-white">
                  <span>{edu.degree}</span>
                  <span className="font-mono text-zinc-400">{edu.period}</span>
                </div>
                <div className="text-xs font-mono text-zinc-300">{edu.institution}</div>
                <p className="text-xs text-zinc-400 leading-relaxed">{edu.desc}</p>
              </div>
            ))}
          </section>

          {/* Technical Skills */}
          <section>
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-crimson-400 border-b border-white/10 pb-1 mb-3">
              Technical Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {skillCategories.map((cat) => (
                <div key={cat.id}>
                  <span className="font-mono text-zinc-400">{cat.title}: </span>
                  <span className="text-zinc-200">
                    {cat.items.map((item) => item.name).join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section>
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-crimson-400 border-b border-white/10 pb-1 mb-3">
              Robotics &amp; Computer Vision Projects
            </h3>
            <div className="space-y-3">
              {selectedProjects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-wrap justify-between gap-2 text-xs font-bold text-white">
                    <span>{proj.title}</span>
                    <span className="font-mono text-zinc-400">{proj.status}</span>
                  </div>
                  <p className="text-xs text-zinc-300 mt-0.5 leading-relaxed">
                    {proj.shortDesc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Activities & Mentoring */}
          <section>
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-crimson-400 border-b border-white/10 pb-1 mb-3">
              Leadership &amp; Activities
            </h3>
            {activitiesData.map((act, idx) => (
              <div key={idx}>
                <div className="flex flex-wrap justify-between gap-2 text-xs font-bold text-white">
                  <span>
                    {act.role} — {act.organization}
                  </span>
                  <span className="font-mono text-zinc-400">{act.period}</span>
                </div>
                <ul className="mt-1.5 space-y-1 text-xs text-zinc-300">
                  {act.points.map((pt, pIdx) => (
                    <li key={pIdx}>• {pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}
