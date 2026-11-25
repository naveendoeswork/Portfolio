import React, { useState } from 'react';
import { ArrowDown, ExternalLink, Terminal, Cpu, Eye, Radio, Sparkles, Compass } from 'lucide-react';
import { Github } from '../components/Icons';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  const [telemetryMode, setTelemetryMode] = useState('vision');

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Subtle Tech Grid & Ambient Glow */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[300px] h-[250px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto w-full">
        {/* Top Status & Telemetry Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-white/5 text-xs font-mono text-slate-400">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-300 font-medium">{personalInfo.status}</span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-slate-400">
            <span>[ SYSTEM: ACTIVE ]</span>
            <span>[ TARGET: ROBOTICS × CV ]</span>
            <span>[ LOC: {personalInfo.location.toUpperCase()} ]</span>
          </div>
        </div>

        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Headline, Subtitle, Bio, CTAs */}
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-wider uppercase">
                <Terminal className="w-3.5 h-3.5" />
                <span>Student Developer & Robotics Explorer</span>
              </div>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-none">
                NAVEEN
              </h1>
              <div className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-200 tracking-tight leading-snug">
                Building at the intersection of{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400">
                  Robotics × AI × Computer Vision
                </span>
              </div>
            </div>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
              I’m a college student learning by building — exploring physical robotics with ESP32 & Arduino, real-time computer vision with OpenCV, machine learning foundations, and quantitative dynamics in the stock market through hands-on implementations.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-mono font-semibold bg-cyan-500 hover:bg-cyan-400 text-black transition-all shadow-lg shadow-cyan-500/20 hover:shadow-cyan-400/30"
              >
                <span>View Projects</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-mono font-medium glass-panel border border-white/10 hover:border-cyan-500/40 text-slate-200 hover:text-white transition-all hover:bg-white/5"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Profile</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-mono text-slate-400 hover:text-cyan-300 hover:bg-white/5 transition-colors"
              >
                <span>Let's Connect →</span>
              </a>
            </div>

            {/* Micro Quick Tags */}
            <div className="pt-4 flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
              <span className="text-slate-500">Focus Areas:</span>
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-slate-300">ESP32 & Arduino</span>
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-slate-300">OpenCV Pipelines</span>
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-slate-300">DSA in C++/Python</span>
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-slate-300">Stock Market Logic</span>
            </div>
          </div>

          {/* Right Column: Interactive Robotics & Perception Telemetry Terminal */}
          <div className="lg:col-span-5">
            <div className="relative glass-panel rounded-2xl border border-white/10 p-5 shadow-2xl bg-[#0a0e16]/90 overflow-hidden">
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  <span className="ml-2 font-mono text-xs text-slate-400 font-medium">telemetry_feed.py</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/20">
                  <Radio className="w-3 h-3 animate-pulse" />
                  <span>STREAM: LIVE</span>
                </div>
              </div>

              {/* Interactive Telemetry Selector Tabs */}
              <div className="grid grid-cols-3 gap-1 mb-4 p-1 rounded-lg bg-black/40 border border-white/5 text-xs font-mono">
                <button
                  onClick={() => setTelemetryMode('vision')}
                  className={`py-1 px-2 rounded flex items-center justify-center gap-1.5 transition-colors ${
                    telemetryMode === 'vision' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>CV Stream</span>
                </button>
                <button
                  onClick={() => setTelemetryMode('rover')}
                  className={`py-1 px-2 rounded flex items-center justify-center gap-1.5 transition-colors ${
                    telemetryMode === 'rover' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>ESP32 Bot</span>
                </button>
                <button
                  onClick={() => setTelemetryMode('aruco')}
                  className={`py-1 px-2 rounded flex items-center justify-center gap-1.5 transition-colors ${
                    telemetryMode === 'aruco' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>ArUco Target</span>
                </button>
              </div>

              {/* Graphical HUD / Telemetry Display */}
              <div className="relative aspect-[4/3] rounded-xl bg-black/70 border border-white/10 flex items-center justify-center overflow-hidden p-4">
                {/* Visual Grid Lines */}
                <div className="absolute inset-0 bg-grid-pattern opacity-30" />

                {/* Simulated Radar Reticle */}
                <div className="absolute w-44 h-44 rounded-full border border-cyan-500/20 flex items-center justify-center">
                  <div className="w-28 h-28 rounded-full border border-dashed border-cyan-500/30" />
                  <div className="w-12 h-12 rounded-full border border-cyan-400/40" />
                  <div className="absolute w-full h-[1px] bg-cyan-500/20" />
                  <div className="absolute h-full w-[1px] bg-cyan-500/20" />
                  {/* Sweep ray */}
                  <div className="absolute inset-0 rounded-full border-t border-cyan-400/60 animate-radar" />
                </div>

                {/* Target Information depending on Mode */}
                {telemetryMode === 'vision' && (
                  <div className="relative z-10 w-full h-full flex flex-col justify-between">
                    <div className="flex justify-between items-start text-[11px] font-mono text-cyan-400">
                      <span className="bg-black/60 px-2 py-0.5 rounded border border-cyan-500/20">
                        HSV: [H: 35-85, S: 100-255]
                      </span>
                      <span className="text-emerald-400">FPS: 32.4</span>
                    </div>

                    {/* Centered Detection Box */}
                    <div className="self-center my-auto p-3 rounded border border-cyan-400 bg-cyan-500/10 text-center">
                      <div className="text-xs font-mono font-bold text-cyan-300">
                        TARGET_COLOR: GREEN
                      </div>
                      <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                        Centroid (cx: 324, cy: 241) | Area: 1420px²
                      </div>
                    </div>

                    <div className="flex justify-between items-end text-[10px] font-mono text-slate-400">
                      <span>Contours: 1 dominant</span>
                      <span className="text-cyan-400">STATUS: TRACKING</span>
                    </div>
                  </div>
                )}

                {telemetryMode === 'rover' && (
                  <div className="relative z-10 w-full h-full flex flex-col justify-between">
                    <div className="flex justify-between items-start text-[11px] font-mono text-cyan-400">
                      <span className="bg-black/60 px-2 py-0.5 rounded border border-cyan-500/20">
                        MCU: ESP32-WROOM-32
                      </span>
                      <span className="text-emerald-400">WiFi: CONNECTED</span>
                    </div>

                    <div className="self-center my-auto p-3 rounded border border-emerald-500/40 bg-emerald-950/20 text-center">
                      <div className="text-xs font-mono font-bold text-emerald-300">
                        MODE: PHONE CONTROL ACTIVE
                      </div>
                      <div className="text-[10px] font-mono text-slate-300 mt-0.5">
                        L298N: Forward PWM 78% | Obstacle Clearance: 42cm
                      </div>
                    </div>

                    <div className="flex justify-between items-end text-[10px] font-mono text-slate-400">
                      <span>Ping Echo: 2.4ms</span>
                      <span className="text-emerald-400">MOTORS: DUAL OK</span>
                    </div>
                  </div>
                )}

                {telemetryMode === 'aruco' && (
                  <div className="relative z-10 w-full h-full flex flex-col justify-between">
                    <div className="flex justify-between items-start text-[11px] font-mono text-amber-400">
                      <span className="bg-black/60 px-2 py-0.5 rounded border border-amber-500/20">
                        DICT_4X4_50 [ACTIVE]
                      </span>
                      <span className="text-amber-400">IN PROGRESS</span>
                    </div>

                    <div className="self-center my-auto p-3 rounded border border-amber-500/40 bg-amber-950/20 text-center">
                      <div className="text-xs font-mono font-bold text-amber-300">
                        FIDUCIAL_ID: #24 DETECTED
                      </div>
                      <div className="text-[10px] font-mono text-slate-300 mt-0.5">
                        Pose: rvec: [0.12, -0.45] | tvec: [0.03, 0.42]
                      </div>
                    </div>

                    <div className="flex justify-between items-end text-[10px] font-mono text-slate-400">
                      <span>Sub-pixel Corners: Refined</span>
                      <span className="text-amber-400">POSE ESTIMATE: RUNNING</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Code / Terminal Line */}
              <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
                <div className="flex items-center gap-1.5 truncate">
                  <span className="text-cyan-400">$</span>
                  <span className="truncate">python -m opencv.track --device 0</span>
                </div>
                <span className="text-emerald-400 font-medium">EXIT 0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
