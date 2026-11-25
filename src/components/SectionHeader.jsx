import React from 'react';

export default function SectionHeader({ tag, title, description, align = "center" }) {
  const isCenter = align === "center";
  return (
    <div className={`mb-12 md:mb-16 ${isCenter ? 'text-center mx-auto' : 'text-left'} max-w-3xl`}>
      {tag && (
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wider uppercase border border-cyan-500/20 bg-cyan-950/30 text-cyan-400 mb-3 ${isCenter ? 'mx-auto' : ''}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
          {tag}
        </div>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-3">
        {title}
      </h2>
      {description && (
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          {description}
        </p>
      )}
      <div className={`mt-4 h-0.5 w-16 bg-gradient-to-r from-cyan-500 to-transparent ${isCenter ? 'mx-auto' : ''}`} />
    </div>
  );
}
