import React, { useEffect, useState } from 'react';
import { AlertCircle, Download, ExternalLink, FileText, Printer, X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const getResumePdfUrl = () => {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${personalInfo.resume.fileName}`;
};

export async function checkResumePdfAvailable() {
  const url = getResumePdfUrl();
  try {
    const response = await fetch(url, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') || '';
    return response.ok && contentType.toLowerCase().includes('application/pdf');
  } catch {
    return false;
  }
}

export async function printResumePdf(onMissingPdf) {
  const url = getResumePdfUrl();
  const available = await checkResumePdfAvailable();
  if (!available) {
    if (typeof onMissingPdf === 'function') {
      onMissingPdf();
    }
    return;
  }

  const iframe = document.createElement('iframe');
  iframe.setAttribute('aria-hidden', 'true');
  iframe.title = 'Print Resume PDF';
  iframe.style.position = 'fixed';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.style.visibility = 'hidden';
  iframe.src = url;

  const cleanup = () => {
    setTimeout(() => {
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    }, 60000);
  };

  iframe.onload = () => {
    try {
      if (iframe.contentWindow) {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
      } else {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    } catch {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
    cleanup();
  };

  iframe.onerror = () => {
    window.open(url, '_blank', 'noopener,noreferrer');
    cleanup();
  };

  document.body.appendChild(iframe);
}

export default function ResumeModal({ isOpen, onClose }) {
  const pdfUrl = getResumePdfUrl();
  const [pdfStatus, setPdfStatus] = useState('checking'); // 'checking' | 'available' | 'missing'

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      setPdfStatus('checking');
      checkResumePdfAvailable().then((ok) => {
        setPdfStatus(ok ? 'available' : 'missing');
      });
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
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl border border-white/15 bg-[#111114] p-5 sm:p-6 text-left shadow-2xl"
      >
        {/* Modal Header & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <FileText className="w-4 h-4 text-crimson-400 shrink-0" aria-hidden="true" />
            <div>
              <h2
                id="resume-modal-title"
                className="text-sm font-bold uppercase tracking-wider text-white"
              >
                Naveen — Resume PDF
              </h2>
              <p className="text-[11px] font-mono text-zinc-400">
                {personalInfo.resume.fileName}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 min-h-[38px] rounded-lg text-xs font-mono font-semibold uppercase bg-[#1a1a22] hover:bg-[#23232e] border border-white/10 text-zinc-200 hover:text-white transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-crimson-400" aria-hidden="true" />
              <span>Open Tab</span>
            </a>

            <a
              href={pdfUrl}
              download={personalInfo.resume.downloadName}
              className="inline-flex items-center gap-1.5 px-3.5 min-h-[38px] rounded-lg text-xs font-mono font-bold uppercase bg-crimson-600 hover:bg-crimson-500 text-white transition-colors"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download</span>
            </a>

            <button
              type="button"
              onClick={() => printResumePdf(() => setPdfStatus('missing'))}
              className="inline-flex items-center gap-1.5 px-3.5 min-h-[38px] rounded-lg text-xs font-mono font-semibold uppercase bg-[#1a1a22] hover:bg-[#23232e] border border-white/10 text-zinc-200 hover:text-white transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-crimson-400" aria-hidden="true" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="p-2 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg bg-[#1a1a22] border border-white/10 text-zinc-300 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Viewer Body */}
        {pdfStatus === 'checking' && (
          <div className="py-16 text-center text-xs font-mono text-zinc-400">
            Loading {personalInfo.resume.fileName}…
          </div>
        )}

        {pdfStatus === 'available' && (
          <>
            {/* Desktop Embedded PDF Viewer */}
            <div className="hidden md:block flex-1 min-h-[68vh] rounded-xl overflow-hidden border border-white/10 bg-[#0a0a0c]">
              <iframe
                src={pdfUrl}
                title="Naveen Robotics Resume PDF"
                className="w-full h-[68vh]"
              />
            </div>

            {/* Mobile Fallback Card (avoids clipped/broken mobile inline iframes) */}
            <div className="md:hidden rounded-xl border border-white/10 bg-[#0a0a0c] p-5 space-y-4 text-center">
              <p className="text-xs text-zinc-300 leading-relaxed">
                Mobile browsers display PDFs best in a full viewer tab or via direct download.
              </p>
              <div className="flex flex-col gap-2.5">
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-lg text-xs font-mono font-bold uppercase bg-crimson-600 hover:bg-crimson-500 text-white"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>Open PDF in New Tab</span>
                </a>
                <a
                  href={pdfUrl}
                  download={personalInfo.resume.downloadName}
                  className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-lg text-xs font-mono font-semibold uppercase bg-[#1a1a22] border border-white/10 text-zinc-200"
                >
                  <Download className="w-4 h-4 text-crimson-400" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </>
        )}

        {pdfStatus === 'missing' && (
          <div className="rounded-xl border border-crimson-600/30 bg-crimson-950/20 p-6 space-y-3 text-left">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-crimson-400">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Static Resume PDF Not Found at {pdfUrl}</span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              The static PDF asset <code className="font-mono text-white">public/{personalInfo.resume.fileName}</code> has not been added to the repository yet. Place your exact resume PDF at <code className="font-mono text-white">public/{personalInfo.resume.fileName}</code> and rebuild so View, Download, and Print serve the original document directly.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
