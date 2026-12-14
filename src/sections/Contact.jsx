import React, { useState } from 'react';
import { Mail, Copy, Check, MapPin, ArrowUpRight, FileText, Download, Printer } from 'lucide-react';
import { Github, Linkedin } from '../components/Icons';
import { personalInfo } from '../data/portfolioData';
import { getResumePdfUrl, printResumePdf } from '../components/ResumeModal';

export default function Contact({ onOpenResume }) {
  const [copied, setCopied] = useState(false);
  const resumePdfUrl = getResumePdfUrl();

  const handleCopyEmail = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(personalInfo.socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 relative bg-[#08080a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT SIDE: CONTACT DETAILS & RECRUITER CTA */}
          <div className="lg:col-span-6 text-left space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-widest uppercase text-crimson-400 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-crimson-500" aria-hidden="true" />
                <span>INTERNSHIPS &amp; COLLABORATION</span>
              </div>
              <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-white tracking-tight leading-none">
                LET'S WORK TOGETHER
              </h2>
            </div>

            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-lg">
              Looking for Robotics Software Engineering, Computer Vision, ROS 2, or Autonomous Systems internship and research opportunities. Let’s connect.
            </p>

            {/* Availability & Resume PDF Actions */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#141418] border border-white/10 text-xs font-mono text-zinc-200">
                <span className="w-2 h-2 rounded-full bg-crimson-500" aria-hidden="true" />
                <span>{personalInfo.availability}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-4 min-h-[42px] rounded-lg bg-crimson-600 hover:bg-crimson-500 text-xs font-mono font-bold uppercase text-white transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>View Resume</span>
                </button>

                <a
                  href={resumePdfUrl}
                  download={personalInfo.resume.downloadName}
                  className="inline-flex items-center gap-2 px-4 min-h-[42px] rounded-lg bg-[#141418] hover:bg-[#1c1c24] border border-white/10 text-xs font-mono font-semibold uppercase text-zinc-200 hover:text-white transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-crimson-400" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={() => printResumePdf(onOpenResume)}
                  className="inline-flex items-center gap-2 px-4 min-h-[42px] rounded-lg bg-[#141418] hover:bg-[#1c1c24] border border-white/10 text-xs font-mono font-semibold uppercase text-zinc-200 hover:text-white transition-colors"
                >
                  <Printer className="w-3.5 h-3.5 text-crimson-400" aria-hidden="true" />
                  <span>Print Resume</span>
                </button>
              </div>
            </div>

            {/* Contact Rows */}
            <div className="space-y-3 pt-2">
              {/* Email Row */}
              <div className="p-4 rounded-xl editorial-card flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-crimson-950/40 border border-crimson-600/30 flex items-center justify-center text-crimson-400 shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono tracking-wider uppercase text-zinc-400">
                      EMAIL ADDRESS
                    </div>
                    <a
                      href={`mailto:${personalInfo.socials.email}`}
                      className="text-xs sm:text-sm font-mono text-white hover:text-crimson-400 transition-colors truncate block"
                    >
                      {personalInfo.socials.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="px-3 min-h-[36px] rounded-lg bg-[#1a1a22] border border-white/10 text-xs font-mono text-zinc-200 hover:text-white hover:border-crimson-500/40 transition-colors flex items-center gap-1.5 shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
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
                  <div className="w-10 h-10 rounded-lg bg-[#14141c] border border-white/10 flex items-center justify-center text-zinc-200 group-hover:text-crimson-400 transition-colors">
                    <Linkedin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono tracking-wider uppercase text-zinc-400">
                      LINKEDIN
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-white group-hover:text-crimson-400 transition-colors">
                      Naveen Parjapat
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-crimson-400 transition-colors" aria-hidden="true" />
              </a>

              {/* GitHub Row */}
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl editorial-card flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#14141c] border border-white/10 flex items-center justify-center text-zinc-200 group-hover:text-crimson-400 transition-colors">
                    <Github className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono tracking-wider uppercase text-zinc-400">
                      GITHUB PROFILE
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-white group-hover:text-crimson-400 transition-colors">
                      github.com/{personalInfo.socials.githubUsername}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-crimson-400 transition-colors" aria-hidden="true" />
              </a>

              {/* Location Row */}
              <div className="p-4 rounded-xl editorial-card flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#14141c] border border-white/10 flex items-center justify-center text-zinc-300">
                  <MapPin className="w-4 h-4 text-crimson-400" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[10px] font-mono tracking-wider uppercase text-zinc-400">
                    LOCATION
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-white">
                    {personalInfo.location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: ROBOTICS STACK & TARGET ROLES TERMINAL */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#0e0e12] p-6 sm:p-8 shadow-2xl text-left">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-crimson-600" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" aria-hidden="true" />
                  <span className="ml-2 text-zinc-300">robotics_profile.yaml</span>
                </div>
                <span className="text-crimson-400 font-semibold">CLASS OF 2029</span>
              </div>

              <pre className="rounded-xl bg-[#070709] border border-white/5 p-5 font-mono text-xs text-zinc-300 overflow-x-auto leading-relaxed">
{`engineer:
  name: "Naveen"
  degree: "B.Tech CSE, DCRUST Murthal"
  graduation: 2029
  society: "Thinkbot Society (Mentor)"

focus_areas:
  - Computer Vision & Perception
  - ArUco Localization (solvePnP)
  - ROS 2 Humble & Navigation
  - Arduino / ESP32 & PID Control

verified_repos:
  - Aruco_Vision_Detection
  - Hand-Gesture-LED-Control
  - Initial_Color_Object_Tracking_using_OpenCV

active_development:
  - Vision-Based Navigation Bot`}
              </pre>

              <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-zinc-400">
                <span>DCRUST MURTHAL • INDIA</span>
                <span className="text-crimson-400 font-bold">NAVEEN</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
