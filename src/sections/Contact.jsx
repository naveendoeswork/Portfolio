import React, { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { personalInfo } from '../data/portfolioData';
import { Github, Linkedin } from '../components/Icons';
import { Mail, Copy, Check, Send, Terminal, Sparkles, ExternalLink } from 'lucide-react';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.socials.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Open default mail client with prefilled message
    const subject = encodeURIComponent(`Collaboration / Project Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Hi Naveen,\n\n${formData.message}\n\nFrom: ${formData.name} (${formData.email})`
    );
    window.location.href = `mailto:${personalInfo.socials.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          tag="Get In Touch"
          title="Let's build something interesting."
          description="Have an idea, project, collaboration, or just want to talk about robotics, vision, or technology?"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Direct Socials & Contact Card */}
          <div className="lg:col-span-5 flex flex-col justify-between glass-panel rounded-2xl border border-white/10 p-6 sm:p-8 bg-[#0a0e16] text-left">
            <div>
              <div className="flex items-center gap-2 pb-4 mb-4 border-b border-white/5 text-xs font-mono text-cyan-400">
                <Terminal className="w-4 h-4" />
                <span>COMMUNICATION_CHANNELS</span>
              </div>

              <h3 className="text-xl font-bold text-white tracking-tight mb-2">
                Direct Channels
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                I am always excited to discuss robotics projects, computer vision experiments, code architecture, or algorithmic market analysis. Reach out through any of these platforms:
              </p>

              {/* Direct Email with One-Click Copy */}
              <div className="mb-6 p-3.5 rounded-xl bg-black/40 border border-white/5">
                <div className="text-[10px] font-mono text-slate-400 uppercase mb-1">
                  Primary Email
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-mono text-cyan-300 truncate">
                    {personalInfo.socials.email}
                  </span>
                  <button
                    onClick={copyEmail}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-300 transition-colors flex items-center gap-1 text-xs font-mono"
                    title="Copy Email"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-[11px] text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span className="text-[11px]">Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Channels List */}
              <div className="space-y-3">
                <a
                  href={`mailto:${personalInfo.socials.email}`}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-xs font-mono text-slate-200 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-cyan-400" />
                    <span>Send Direct Email</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                </a>

                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-xs font-mono text-slate-200 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Linkedin className="w-4 h-4 text-blue-400" />
                    <span>LinkedIn Profile</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                </a>

                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-xs font-mono text-slate-200 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Github className="w-4 h-4 text-purple-400" />
                    <span>GitHub Repositories</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                </a>
              </div>
            </div>

            {/* Quick Status Note */}
            <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs font-mono text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Response time: Usually within 24 hours</span>
            </div>
          </div>

          {/* Quick Message Dispatcher Form */}
          <div className="lg:col-span-7 glass-panel rounded-2xl border border-white/10 p-6 sm:p-8 bg-[#0b0f17] text-left">
            <h3 className="text-lg font-bold text-white tracking-tight mb-1">
              Send a Message
            </h3>
            <p className="text-xs text-slate-400 font-mono mb-6">
              Drop a note directly to start a conversation.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase tracking-wider">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-slate-100 placeholder-slate-600 text-sm font-mono focus:outline-none focus:border-cyan-500/50 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase tracking-wider">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-slate-100 placeholder-slate-600 text-sm font-mono focus:outline-none focus:border-cyan-500/50 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase tracking-wider">
                  Message / Idea
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Hey Naveen, saw your ESP32 bot & OpenCV projects..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-slate-100 placeholder-slate-600 text-sm font-mono focus:outline-none focus:border-cyan-500/50 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl text-xs font-mono font-semibold bg-cyan-500 hover:bg-cyan-400 text-black flex items-center justify-center gap-2 transition-all shadow-md shadow-cyan-500/20"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Dispatch Email Message</span>
              </button>

              {submitted && (
                <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-mono text-center">
                  Email client opened! Feel free to hit send.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
