import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, FileText, Mail, MapPin, Terminal } from 'lucide-react';
import { Github, Linkedin } from '../components/Icons';
import { personalInfo } from '../data/portfolioData';

const PIPELINE_TABS = [
  {
    id: 'aruco',
    label: 'vision_core.py',
    badge: 'ArUco + solvePnP',
    lines: [
      { key: 'CALIB', val: 'camera_calibration.npz (cv.undistort)' },
      { key: 'DETECT', val: 'cv.aruco.DICT_4X4_100 -> target ID' },
      { key: 'POSE', val: 'cv.solvePnP -> tvec (x_m, y_m, z_m)' },
      { key: 'VERIFY', val: 'cv.projectPoints -> reprojection_error_px' },
      { key: 'OUTPUT', val: 'RobotController.decide() + HUD' },
    ],
  },
  {
    id: 'gesture',
    label: 'hand_pwm.py',
    badge: 'MediaPipe + Arduino',
    lines: [
      { key: 'CAPTURE', val: 'cv.VideoCapture(0) BGR -> RGB' },
      { key: 'MODEL', val: 'MediaPipe HandLandmarker (21 pts)' },
      { key: 'NORM', val: 'd(thumb#4, index#8) / d(mcp#5, mcp#17)' },
      { key: 'SERIAL', val: 'pyserial 9600 baud -> [0..255]' },
      { key: 'MCU', val: 'Arduino analogWrite(pin 9, brightness)' },
    ],
  },
  {
    id: 'color',
    label: 'color_track.py',
    badge: 'HSV + Contours',
    lines: [
      { key: 'SPACE', val: 'BGR -> HSV + 6-axis Trackbar bounds' },
      { key: 'FILTER', val: 'MORPH_OPEN + MORPH_CLOSE (3x3)' },
      { key: 'CONTOUR', val: 'RETR_EXTERNAL -> area > MIN_AREA(500)' },
      { key: 'TRACK', val: 'boundingRect center + 50-pt trail' },
    ],
  },
];

export default function Hero({ onOpenResume }) {
  const [activePipeline, setActivePipeline] = useState('aruco');
  const currentTab = PIPELINE_TABS.find((t) => t.id === activePipeline) || PIPELINE_TABS[0];

  return (
    <section
      id="hero"
      className="relative pt-28 pb-20 md:pt-36 md:pb-24 overflow-hidden border-b border-white/5"
    >
      {/* Subtle Dot Grid Background */}
      <div className="absolute inset-0 bg-editorial-dot opacity-70 pointer-events-none" aria-hidden="true" />

      {/* Decorative Background Wordmark (non-heading for clean semantics) */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center select-none pointer-events-none z-0 overflow-hidden"
      >
        <span className="font-display text-[17vw] sm:text-[16vw] leading-none tracking-tight text-crimson-900/[0.11] whitespace-nowrap block">
          {personalInfo.heroDisplayWordmark}
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Clear Robotics Identity & Positioning */}
          <div className="lg:col-span-6 text-left space-y-5">
            <div className="space-y-2">
              <span className="font-script text-3xl sm:text-4xl text-crimson-400 block -rotate-1">
                {personalInfo.greeting}
              </span>
              <div className="font-display text-6xl sm:text-7xl md:text-8xl tracking-tight text-white leading-[0.9]">
                {personalInfo.name.toUpperCase()}
              </div>
              <div className="text-xs sm:text-sm font-mono font-semibold tracking-widest uppercase text-crimson-400 pt-1">
                {personalInfo.role} • {personalInfo.educationSummary}
              </div>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-[26px] font-bold text-zinc-100 leading-snug tracking-tight max-w-xl">
              {personalInfo.headline}
            </h1>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-xl">
              {personalInfo.bio}
            </p>

            {/* Location & Availability Pill */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141418] border border-white/10 text-xs font-mono text-zinc-300">
                <MapPin className="w-3.5 h-3.5 text-crimson-400" aria-hidden="true" />
                <span>{personalInfo.location}</span>
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141418] border border-white/10 text-xs font-mono text-zinc-300">
                <span className="w-2 h-2 rounded-full bg-crimson-500" aria-hidden="true" />
                <span>{personalInfo.availability}</span>
              </span>
            </div>

            {/* Primary & Recruiter CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 min-h-[44px] rounded-lg text-xs font-bold tracking-widest uppercase bg-crimson-600 hover:bg-crimson-500 text-white transition-colors shadow-lg shadow-crimson-950/50"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-lg text-xs font-semibold tracking-wider uppercase editorial-card text-zinc-100 hover:text-white"
              >
                <FileText className="w-4 h-4 text-crimson-400" aria-hidden="true" />
                <span>View Resume</span>
              </button>
            </div>

            {/* Direct Social Strip */}
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-zinc-400">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-1 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4 text-zinc-300" aria-hidden="true" />
                <span>github.com/{personalInfo.socials.githubUsername}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>

              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-1 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4 text-zinc-300" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${personalInfo.socials.email}`}
                className="inline-flex items-center gap-1.5 py-1 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-zinc-300" aria-hidden="true" />
                <span>{personalInfo.socials.email}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Verified Implementation Pipeline Inspector + 3 Factual Highlights */}
          <div className="lg:col-span-6 space-y-5">
            {/* Code/Pipeline Card reflecting actual repos */}
            <div className="rounded-2xl border border-white/10 bg-[#101014] p-5 sm:p-6 shadow-2xl text-left">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-300">
                  <Terminal className="w-4 h-4 text-crimson-400" aria-hidden="true" />
                  <span className="font-semibold">IMPLEMENTED PIPELINES</span>
                </div>
                <span className="text-[11px] font-mono text-crimson-400">
                  {currentTab.badge}
                </span>
              </div>

              {/* Pipeline Switcher */}
              <div
                role="tablist"
                aria-label="Select implemented vision pipeline"
                className="flex flex-wrap sm:grid sm:grid-cols-3 gap-1.5 p-1 rounded-lg bg-[#0a0a0c] border border-white/5 mb-4"
              >
                {PIPELINE_TABS.map((tab) => {
                  const selected = tab.id === activePipeline;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => setActivePipeline(tab.id)}
                      className={`flex-1 min-w-[110px] sm:min-w-0 py-2 px-2.5 rounded text-[11px] font-mono whitespace-nowrap transition-colors ${
                        selected
                          ? 'bg-crimson-600/20 text-white border border-crimson-500/40 font-semibold'
                          : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Verified Code Architecture Steps */}
              <div className="space-y-2 bg-[#08080a] border border-white/5 rounded-xl p-4 font-mono text-xs">
                {currentTab.lines.map((line, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 py-1 border-b border-white/[0.04] last:border-none"
                  >
                    <span className="text-crimson-400 font-semibold shrink-0 w-20">
                      [{line.key}]
                    </span>
                    <span className="text-zinc-300 break-words">{line.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3 Factual Identity Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-left">
              {personalInfo.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl editorial-card relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-crimson-600" aria-hidden="true" />
                  <div className="font-display text-3xl sm:text-4xl text-crimson-500 leading-none tracking-tight pl-2">
                    {item.value}
                  </div>
                  <div className="text-[11px] font-mono font-semibold tracking-wider uppercase text-zinc-300 mt-1.5 pl-2">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
