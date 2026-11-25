import React, { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { personalInfo } from '../data/portfolioData';
import { FileText, Download, Eye, ExternalLink, GraduationCap, Award, Briefcase, CheckCircle2, X } from 'lucide-react';

export default function Resume() {
  const [showViewerModal, setShowViewerModal] = useState(false);

  const handleDownload = () => {
    // Generate a clean printable version or open print dialog
    window.print();
  };

  return (
    <section id="resume" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          tag="Curriculum Vitae"
          title="Resume & Qualifications"
          description="A summary of academic foundations, technical projects, and hands-on competencies."
        />

        {/* Resume Presentation Card */}
        <div className="glass-panel rounded-2xl border border-white/10 p-6 sm:p-8 bg-[#0a0e16] text-left">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-white/5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {personalInfo.name} — Technical Resume
                </h3>
                <p className="text-xs font-mono text-slate-400 mt-0.5">
                  Undergraduate Student • Robotics, Vision & Software
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setShowViewerModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono font-medium glass-panel border border-white/10 hover:border-cyan-500/40 text-slate-200 hover:text-white transition-all hover:bg-white/5"
              >
                <Eye className="w-4 h-4 text-cyan-400" />
                <span>View Resume</span>
              </button>

              <button
                onClick={handleDownload}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-mono font-semibold bg-cyan-500 hover:bg-cyan-400 text-black transition-all shadow-md shadow-cyan-500/20"
              >
                <Download className="w-4 h-4" />
                <span>Download / Print</span>
              </button>
            </div>
          </div>

          {/* Quick Resume Summary Overview (Truthful, No Fake Stats) */}
          <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Education Block */}
            <div className="p-4 rounded-xl bg-black/30 border border-white/5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
                <GraduationCap className="w-4 h-4" />
                <span>Education</span>
              </div>
              <h4 className="text-sm font-semibold text-white">Undergraduate Degree</h4>
              <p className="text-xs text-slate-400 font-mono mt-0.5">Engineering Student</p>
              <p className="text-xs text-slate-500 mt-2">
                Focus on Computer Science fundamentals, Object-Oriented Programming, and Data Structures.
              </p>
            </div>

            {/* Core Practice Block */}
            <div className="p-4 rounded-xl bg-black/30 border border-white/5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2">
                <Briefcase className="w-4 h-4" />
                <span>Practical Project Work</span>
              </div>
              <h4 className="text-sm font-semibold text-white">Hands-On Implementations</h4>
              <p className="text-xs text-slate-400 font-mono mt-0.5">ESP32, OpenCV & Algorithms</p>
              <p className="text-xs text-slate-500 mt-2">
                Dual-mode obstacle avoiding / phone-controlled bot, real-time color tracking, and touchless brightness controls.
              </p>
            </div>

            {/* Continuous Learning Block */}
            <div className="p-4 rounded-xl bg-black/30 border border-white/5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 mb-2">
                <Award className="w-4 h-4" />
                <span>Focus Areas</span>
              </div>
              <h4 className="text-sm font-semibold text-white">Self-Driven Learning</h4>
              <p className="text-xs text-slate-400 font-mono mt-0.5">Robotics × CV × Stock Market</p>
              <p className="text-xs text-slate-500 mt-2">
                ArUco marker tracking, ROS2 architecture, ML math models, and quantitative equity dynamics.
              </p>
            </div>
          </div>
        </div>

        {/* Resume Modal Viewer */}
        {showViewerModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
            <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-panel rounded-2xl border border-white/10 bg-[#0d121c] p-6 sm:p-10 text-left shadow-2xl">
              <button
                onClick={() => setShowViewerModal(false)}
                className="absolute top-5 right-5 p-2 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Document Header */}
              <div className="border-b border-white/10 pb-6 mb-6">
                <h2 className="text-3xl font-extrabold text-white tracking-tight font-mono">
                  {personalInfo.name.toUpperCase()}
                </h2>
                <div className="text-sm font-mono text-cyan-400 mt-1">
                  Robotics Enthusiast • Computer Vision & AI/ML Explorer
                </div>
                <div className="flex flex-wrap gap-4 mt-3 text-xs font-mono text-slate-400">
                  <span>Email: {personalInfo.socials.email}</span>
                  <span>•</span>
                  <span>GitHub: github.com/{personalInfo.socials.githubUsername}</span>
                  <span>•</span>
                  <span>LinkedIn: naveen-parjapat</span>
                </div>
              </div>

              {/* Resume Body */}
              <div className="space-y-6 text-sm text-slate-300">
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2 border-b border-white/5 pb-1">
                    PROFILE SUMMARY
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-300">
                    College undergraduate committed to hands-on engineering and physical computing. Experienced in developing real-time computer vision algorithms using OpenCV, designing and soldering embedded robotic platforms with ESP32 and Arduino, implementing core Data Structures in C/C++, and analyzing financial market mechanics.
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2 border-b border-white/5 pb-1">
                    TECHNICAL SKILLS
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                    <div>
                      <span className="text-slate-400">Languages:</span> Python, C, C++, Java
                    </div>
                    <div>
                      <span className="text-slate-400">Robotics & Hardware:</span> ESP32, Arduino, L298N, Ultrasonic, ROS2 (Learning)
                    </div>
                    <div>
                      <span className="text-slate-400">Computer Vision:</span> OpenCV, HSV Color Filtering, Contours, ArUco (Learning)
                    </div>
                    <div>
                      <span className="text-slate-400">Analytics & Interests:</span> Stock Market Dynamics, Technical Analysis, ML
                    </div>
                    <div>
                      <span className="text-slate-400">Tools:</span> Git, GitHub, Linux, VS Code
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2 border-b border-white/5 pb-1">
                    PROJECT HIGHLIGHTS
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between items-center text-xs font-bold text-white">
                        <span>Obstacle Avoiding & Phone-Controlled Bot (ESP32)</span>
                        <span className="font-mono text-slate-400">Completed</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Engineered an ultrasonic autonomous obstacle avoiding rover, subsequently integrated with an ESP32 microcontroller enabling real-time smartphone WiFi/Bluetooth manual teleoperation.
                      </p>
                    </div>

                    <div>
                      <div className="flex justify-between items-center text-xs font-bold text-white">
                        <span>Real-Time Color Object Detection & Tracking (OpenCV)</span>
                        <span className="font-mono text-slate-400">Completed</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Implemented robust HSV color space segmentation, morphological noise reduction, contour extraction, and spatial centroid trajectory tracking at 30+ FPS.
                      </p>
                    </div>

                    <div>
                      <div className="flex justify-between items-center text-xs font-bold text-white">
                        <span>ArUco Marker Detection & Pose Estimation</span>
                        <span className="font-mono text-amber-400">In Progress</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Developing synthetic fiducial marker identification and camera coordinate matrix estimation for robotic localization.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2 border-b border-white/5 pb-1">
                    EDUCATION
                  </h3>
                  <div>
                    <div className="flex justify-between items-center text-xs font-bold text-white">
                      <span>Undergraduate Engineering Student</span>
                      <span className="font-mono text-slate-400">Current</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Focusing on Computer Science & Robotics Foundations.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 flex justify-end gap-3">
                <button
                  onClick={() => setShowViewerModal(false)}
                  className="px-4 py-2 rounded-lg text-xs font-mono bg-white/5 text-slate-300 hover:bg-white/10"
                >
                  Close
                </button>
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 rounded-lg text-xs font-mono bg-cyan-500 hover:bg-cyan-400 text-black font-semibold"
                >
                  Print / Save as PDF
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
