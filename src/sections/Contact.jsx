import React, { useState } from 'react';
import { Mail, Copy, Check, ExternalLink, MapPin, Terminal, ArrowUpRight } from 'lucide-react';
import { Github, Linkedin } from '../components/Icons';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.socials.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-24 relative border-t border-white/5 bg-[#08080a] overflow-hidden">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-crimson-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* ================= LEFT SIDE: CONTACT DETAILS & HEADING ================= */}
          <div className="lg:col-span-6 text-left space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-widest uppercase text-crimson-400 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-crimson-500 animate-ping"></span>
                COLLABORATION & INQUIRIES
              </div>
              <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-white tracking-tight leading-none">
                LET'S WORK TOGETHER
              </h2>
            </div>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-lg">
              Have an exciting project, robotics challenge, computer vision research question, or algorithmic trading idea? I am always eager to collaborate, learn, and build impactful systems.
            </p>

            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141418] border border-white/10 text-xs font-mono text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-crimson-500" />
              <span>{personalInfo.availability}</span>
            </div>

            {/* Clean Contact Rows with Icon Boxes */}
            <div className="space-y-3 pt-2">
              {/* Email Row with Copy Button */}
              <div className="p-4 rounded-xl editorial-card flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 truncate">
                  <div className="w-10 h-10 rounded-lg bg-crimson-950/40 border border-crimson-600/30 flex items-center justify-center text-crimson-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <div className="text-[10px] font-mono tracking-wider uppercase text-zinc-400">EMAIL ADDRESS</div>
                    <a
                      href={`mailto:${personalInfo.socials.email}`}
                      className="text-xs sm:text-sm font-mono text-white hover:text-crimson-400 transition-colors truncate block"
                    >
                      {personalInfo.socials.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-lg bg-[#1a1a22] border border-white/10 text-xs font-mono text-zinc-300 hover:text-white hover:border-crimson-500/40 transition-all flex items-center gap-1.5 shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn Row */}
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl editorial-card flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#14141c] border border-white/10 flex items-center justify-center text-zinc-300 group-hover:text-crimson-400 transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono tracking-wider uppercase text-zinc-400">PROFESSIONAL NETWORK</div>
                    <div className="text-xs sm:text-sm font-bold text-white group-hover:text-crimson-400 transition-colors">
                      LinkedIn Profile
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-crimson-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              {/* GitHub Row */}
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl editorial-card flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#14141c] border border-white/10 flex items-center justify-center text-zinc-300 group-hover:text-crimson-400 transition-colors">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono tracking-wider uppercase text-zinc-400">CODE REPOSITORIES</div>
                    <div className="text-xs sm:text-sm font-bold text-white group-hover:text-crimson-400 transition-colors">
                      github.com/{personalInfo.socials.githubUsername}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-crimson-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              {/* Location Row */}
              <div className="p-4 rounded-xl editorial-card flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#14141c] border border-white/10 flex items-center justify-center text-zinc-300">
                  <MapPin className="w-4 h-4 text-crimson-400" />
                </div>
                <div>
                  <div className="text-[10px] font-mono tracking-wider uppercase text-zinc-400">LOCATION</div>
                  <div className="text-xs sm:text-sm font-bold text-white">
                    India (Open to Remote & Relocation)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ================= RIGHT SIDE: DARK SHOWCASE WORKSPACE MOCKUP ================= */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#0e0e12] p-6 sm:p-8 shadow-2xl relative overflow-hidden text-left">
              {/* Top Terminal Bar */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-crimson-600" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                  <span className="ml-2 text-zinc-400">naveen_workspace.env</span>
                </div>
                <span className="text-crimson-400 font-semibold">ONLINE</span>
              </div>

              {/* Mockup Screen Representation */}
              <div className="rounded-xl bg-black/60 border border-white/5 p-5 space-y-4 font-mono text-xs">
                <div className="flex items-center justify-between text-zinc-500 text-[11px]">
                  <span>// SYSTEM HARDWARE & VISION CORE</span>
                  <span>BUILD_v2.4</span>
                </div>

                <div className="space-y-1.5 text-zinc-300">
                  <div className="text-crimson-400 font-bold">$ mcu --connect esp32 --wifi</div>
                  <div className="text-zinc-400 pl-4">→ Dual-core ESP32 initialized on rover</div>
                  <div className="text-crimson-400 font-bold">$ python cv_pipeline.py --hsv</div>
                  <div className="text-zinc-400 pl-4">→ Tracking green target at 32 FPS</div>
                  <div className="text-crimson-400 font-bold">$ python trade_diary.py --summary</div>
                  <div className="text-zinc-400 pl-4">→ Risk-Reward evaluated: Win rate 68%</div>
                </div>

                <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-zinc-400">
                  <span className="text-emerald-400">✓ ALL SYSTEMS OPERATIONAL</span>
                  <span>READY TO COLLABORATE</span>
                </div>
              </div>

              {/* Bottom Card Annotation */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-zinc-500">
                <span>PORTFOLIO EDITORIAL MOCKUP</span>
                <span className="text-crimson-400 font-bold">NAVEEN.DEV</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
