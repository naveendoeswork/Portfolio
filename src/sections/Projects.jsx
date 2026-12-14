import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Code2,
  Compass,
  Cpu,
  Crosshair,
  ExternalLink,
  Hand,
  X,
} from 'lucide-react';
import { Github } from '../components/Icons';
import { personalInfo, selectedProjects } from '../data/portfolioData';

function ProjectVisual({ project }) {
  if (project.visualType === 'navigation') {
    return (
      <div className="w-full p-3.5 rounded-lg bg-[#08080a] border border-amber-500/20 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
        <div className="w-12 h-12 rounded-lg bg-amber-950/40 border border-amber-500/30 flex items-center justify-center text-amber-300 shrink-0">
          <Compass className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-[180px] text-[11px] font-mono space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-1 text-zinc-200 font-semibold">
            <span>Camera Perception (OpenCV) → Closed-Loop Drive</span>
            <span className="text-amber-300">ROS 2 Humble</span>
          </div>
          <div className="text-zinc-400">
            Visual Path / Obstacle Detection → Navigation Commands → Embedded Motor Control
          </div>
        </div>
      </div>
    );
  }

  if (project.visualType === 'aruco') {
    return (
      <div className="w-full p-3.5 rounded-lg bg-[#08080a] border border-white/5 flex items-center justify-between gap-4">
        <div className="w-16 h-16 shrink-0 bg-white rounded p-1.5 flex items-center justify-center border-2 border-zinc-800">
          <svg viewBox="0 0 40 40" className="w-full h-full" aria-hidden="true">
            <rect width="40" height="40" fill="#09090b" />
            <rect x="6" y="6" width="8" height="8" fill="#ffffff" />
            <rect x="26" y="6" width="8" height="8" fill="#ffffff" />
            <rect x="16" y="16" width="8" height="8" fill="#dc2626" />
            <rect x="6" y="26" width="8" height="8" fill="#ffffff" />
            <rect x="26" y="26" width="8" height="8" fill="#ffffff" />
          </svg>
        </div>
        <div className="flex-1 text-[11px] font-mono space-y-1 text-left">
          <div className="text-zinc-300 font-semibold">DICT_4X4_100 • solvePnP</div>
          <div className="text-crimson-400">undistort(camera_calibration.npz)</div>
          <div className="text-zinc-400">tvec (x, y, z) → CommandDecision</div>
        </div>
      </div>
    );
  }

  if (project.visualType === 'gesture') {
    return (
      <div className="w-full p-3.5 rounded-lg bg-[#08080a] border border-white/5 flex items-center justify-between gap-3">
        <div className="w-12 h-12 rounded-lg bg-crimson-950/40 border border-crimson-600/30 flex items-center justify-center text-crimson-400 shrink-0">
          <Hand className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="flex-1 text-[11px] font-mono space-y-1">
          <div className="flex items-center justify-between text-zinc-300">
            <span>21 Landmarks → Norm Dist</span>
            <span className="text-crimson-400">0–255 PWM</span>
          </div>
          <div className="text-zinc-400">USB Serial (9600 baud) → Arduino Pin 9</div>
        </div>
      </div>
    );
  }

  if (project.visualType === 'vision') {
    return (
      <div className="w-full p-3.5 rounded-lg bg-[#08080a] border border-white/5 space-y-2 font-mono text-[11px]">
        <div className="flex flex-wrap items-center justify-between gap-1 text-zinc-400">
          <span>BGR → HSV • 6-Axis Trackbars</span>
          <span className="text-zinc-300">MIN_AREA: 500</span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-1 px-3 py-2 rounded border border-dashed border-crimson-500/40 bg-crimson-950/10 text-crimson-300">
          <span>MORPH_OPEN + MORPH_CLOSE (3×3)</span>
          <span className="text-zinc-300">50-pt Trail</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full p-3.5 rounded-lg bg-[#08080a] border border-white/5 flex items-center justify-between gap-3">
      <div className="w-12 h-12 rounded-lg bg-crimson-950/40 border border-crimson-600/30 flex items-center justify-center text-crimson-400 shrink-0">
        <Bot className="w-5 h-5" aria-hidden="true" />
      </div>
      <div className="flex-1 text-[11px] font-mono space-y-1">
        <div className="text-zinc-200 font-semibold">Arduino / ESP32 + L298N H-Bridge</div>
        <div className="text-zinc-400">PID Line Follower • Ultrasonic • Phone Control</div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-20 sm:py-24 relative border-b border-white/5 bg-[#0a0a0c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 text-left">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-widest uppercase text-crimson-400 mb-2">
              <Crosshair className="w-4 h-4" aria-hidden="true" />
              <span>VERIFIED ENGINEERING WORK</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-none">
              SELECTED PROJECTS
            </h2>
          </div>

          <a
            href={personalInfo.socials.githubRepos}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-widest uppercase text-zinc-300 hover:text-crimson-400 transition-colors py-1"
          >
            <span>All Repositories on GitHub</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* 2-Column Balanced Grid with Featured Active Project Spanning Full Width */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {selectedProjects.map((project) => (
            <article
              key={project.id}
              className={`editorial-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between text-left ${
                project.featured
                  ? 'lg:col-span-2 border-amber-500/25 bg-gradient-to-br from-[#141316] via-[#111114] to-[#111114]'
                  : ''
              }`}
            >
              <div>
                {/* Top Index & Status Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-2xl text-crimson-500 leading-none">
                      {project.index}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-[#18181f] border border-white/10 text-[11px] font-mono tracking-wider uppercase text-zinc-300">
                      {project.badge}
                    </span>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${
                      project.status === 'Active Development'
                        ? 'bg-amber-950/50 text-amber-300 border-amber-500/35'
                        : project.status === 'Completed'
                        ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/25'
                        : 'bg-zinc-900 text-zinc-300 border-white/10'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-1.5 h-1.5 rounded-full ${
                        project.status === 'Active Development'
                          ? 'bg-amber-400'
                          : project.status === 'Completed'
                          ? 'bg-emerald-400'
                          : 'bg-zinc-400'
                      }`}
                    />
                    {project.status}
                  </span>
                </div>

                {/* Title & Category */}
                <div className="mb-4">
                  <div className="text-[11px] font-mono font-semibold tracking-wider uppercase text-crimson-400 mb-1">
                    {project.category}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl text-white tracking-tight leading-tight">
                    {project.title}
                  </h3>
                </div>

                {/* Technical Pipeline Visual */}
                <div className="mb-5">
                  <ProjectVisual project={project} />
                </div>

                {/* Concise Technical Summary */}
                <p className="text-sm text-zinc-300 leading-relaxed mb-4">
                  {project.shortDesc}
                </p>

                {/* Contribution snippet */}
                <div className="text-xs text-zinc-400 bg-[#0c0c0f] border border-white/5 rounded-xl p-3.5 mb-5">
                  <span className="font-mono text-crimson-400 font-semibold uppercase mr-1.5">
                    Contribution:
                  </span>
                  <span>{project.contribution}</span>
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded text-[11px] font-mono bg-[#16161c] border border-white/10 text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-2 px-4 min-h-[40px] rounded-lg text-xs font-bold tracking-wider uppercase bg-crimson-600/15 hover:bg-crimson-600 text-crimson-300 hover:text-white border border-crimson-500/30 transition-colors"
                >
                  <span>Case Study &amp; Details</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>

                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 min-h-[40px] rounded-lg text-xs font-mono text-zinc-200 hover:text-white bg-[#18181f] hover:bg-[#22222c] border border-white/10 transition-colors"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    <span>{project.githubLabel || 'Repository'}</span>
                    <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href={personalInfo.socials.githubRepos}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 min-h-[40px] rounded-lg text-xs font-mono text-zinc-300 hover:text-white bg-[#14141a] hover:bg-[#1e1e26] border border-white/10 transition-colors"
                  >
                    <Cpu className="w-3.5 h-3.5 text-crimson-400" aria-hidden="true" />
                    <span>All GitHub Repos</span>
                    <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* DSA / LeetCode Practice Strip */}
        <div className="mt-10 rounded-xl border border-white/10 bg-[#111114] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-crimson-950/40 border border-crimson-600/30 flex items-center justify-center text-crimson-400 shrink-0">
              <Code2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white tracking-wide uppercase">
                Data Structures &amp; Problem Solving (Python)
              </h3>
              <p className="text-xs text-zinc-400 mt-0.5">
                Ongoing LeetCode solutions and core algorithmic practice tracked publicly on GitHub.
              </p>
            </div>
          </div>

          <a
            href={personalInfo.socials.leetcodeRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 min-h-[40px] rounded-lg text-xs font-mono font-semibold bg-[#18181f] hover:bg-[#22222c] border border-white/10 text-zinc-200 hover:text-white transition-colors shrink-0"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>View Leetcode Repo</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#111114] p-6 sm:p-8 text-left shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project case study"
              className="absolute top-5 right-5 p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg bg-[#1a1a20] border border-white/10 text-zinc-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2 pr-12">
              <span className="font-display text-2xl text-crimson-500">
                {selectedProject.index}
              </span>
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                {selectedProject.category}
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="font-display text-3xl sm:text-4xl text-white tracking-tight mb-5 pr-10"
            >
              {selectedProject.title}
            </h3>

            <div className="space-y-5 text-sm">
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-crimson-400 mb-1.5">
                  Problem Solved
                </h4>
                <p className="text-zinc-300 leading-relaxed">{selectedProject.problem}</p>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-crimson-400 mb-1.5">
                  Technical Implementation
                </h4>
                <p className="text-zinc-300 leading-relaxed">{selectedProject.implementation}</p>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-crimson-400 mb-1.5">
                  My Contribution
                </h4>
                <p className="text-zinc-300 leading-relaxed">{selectedProject.contribution}</p>
              </div>

              {selectedProject.repoScopeNote && (
                <div className="p-3.5 rounded-xl bg-crimson-950/20 border border-crimson-600/25 text-xs text-zinc-300 font-mono leading-relaxed">
                  <span className="text-crimson-400 font-bold">REPO SCOPE NOTE: </span>
                  {selectedProject.repoScopeNote}
                </div>
              )}

              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-crimson-400 mb-2.5">
                  Key Implemented Features
                </h4>
                <ul className="space-y-2 bg-[#0c0c0f] border border-white/5 rounded-xl p-4">
                  {selectedProject.features.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                      <span className="text-crimson-500 font-mono mt-0.5" aria-hidden="true">
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-crimson-400 mb-2">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 text-xs font-mono rounded bg-[#18181f] border border-white/10 text-zinc-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-5 mt-6 border-t border-white/10">
              {selectedProject.github ? (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 min-h-[42px] rounded-lg text-xs font-bold tracking-wider uppercase bg-crimson-600 hover:bg-crimson-500 text-white transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>Open GitHub Repository</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="text-xs font-mono text-zinc-400">
                  Hardware prototype (no public repository yet)
                </span>
              )}

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 min-h-[42px] rounded-lg text-xs font-semibold tracking-wider uppercase bg-[#18181f] hover:bg-[#22222c] text-zinc-200 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
