import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { githubShowcase, personalInfo } from '../data/portfolioData';
import { Github } from '../components/Icons';
import { ExternalLink, GitFork, Star, Terminal, FolderGit2, ArrowUpRight } from 'lucide-react';

export default function GithubShowcase() {
  return (
    <section id="github" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Open Source & Version Control"
          title="GitHub Repositories"
          description="Direct access to code implementations, project files, and experimentation history."
        />

        {/* GitHub Profile Banner Card */}
        <div className="glass-panel rounded-2xl border border-white/10 p-6 sm:p-8 bg-[#090d16] mb-10 text-left">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-white/5">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-md shadow-cyan-500/10">
                <Github className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {githubShowcase.username}
                  </h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-950/60 text-cyan-400 border border-cyan-500/30">
                    PUBLIC REPOSITORIES
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  Robotics, Computer Vision & Systems Codebases
                </p>
              </div>
            </div>

            <a
              href={githubShowcase.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-mono font-semibold bg-cyan-500 hover:bg-cyan-400 text-black transition-all shadow-md shadow-cyan-500/20"
            >
              <Github className="w-4 h-4" />
              <span>Browse All Repositories</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-between text-xs font-mono text-slate-400 gap-3">
            <div className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span>Host: github.com/{githubShowcase.username}</span>
            </div>
            <div className="text-slate-400">
              * Live repository links point directly to public repos
            </div>
          </div>
        </div>

        {/* Featured Repository Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {githubShowcase.pinnedRepos.map((repo, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-xl border border-white/5 p-6 bg-[#0a0e16]/80 hover:border-cyan-500/30 transition-all text-left flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <FolderGit2 className="w-4 h-4 text-cyan-400" />
                    <h4 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors font-mono tracking-tight">
                      {repo.name}
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5">
                    Public
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {repo.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {repo.topics.map((topic, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-black/40 border border-white/5 text-slate-400"
                    >
                      #{topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2 text-slate-300">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: repo.languageColor }}
                  />
                  <span>{repo.language}</span>
                </div>

                <a
                  href={githubShowcase.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  <span>Inspect Code</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
