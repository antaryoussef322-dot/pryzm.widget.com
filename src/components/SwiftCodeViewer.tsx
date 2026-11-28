import React, { useState } from 'react';
import { Copy, Check, Download } from 'lucide-react';
import { SWIFT_SOURCE_FILES } from '../data/swiftSource';

export const SwiftCodeViewer: React.FC = () => {
  const [selectedId, setSelectedId] = useState(SWIFT_SOURCE_FILES[0].id);
  const [copied, setCopied] = useState(false);

  const currentFile =
    SWIFT_SOURCE_FILES.find((f) => f.id === selectedId) ?? SWIFT_SOURCE_FILES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentFile.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleDownloadSwift = () => {
    const blob = new Blob([currentFile.code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = currentFile.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div>
          <h2 className="font-display text-lg font-bold text-white">
            Native SwiftUI & WidgetKit Source Pack
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Ready-to-compile iOS 17+ SwiftUI views optimized for iPhone 13 (390×844 pts)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-200 flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
            <span>{copied ? 'Copied' : 'Copy File'}</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadSwift}
            className="px-3 py-1.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <Download size={13} />
            <span>Download .swift</span>
          </button>
        </div>
      </div>

      {/* File Selector Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {SWIFT_SOURCE_FILES.map((file) => {
          const active = file.id === currentFile.id;
          return (
            <button
              key={file.id}
              type="button"
              onClick={() => setSelectedId(file.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                active
                  ? 'bg-cyan-400/20 text-cyan-200 border border-cyan-400/50'
                  : 'bg-white/5 text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              {file.filename}
            </button>
          );
        })}
      </div>

      {/* File Metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs">
        <span className="text-slate-200 font-medium">{currentFile.summary}</span>
        <span className="text-cyan-300/90 font-mono-tabular">{currentFile.target}</span>
      </div>

      {/* Code Block */}
      <pre className="p-4 rounded-2xl bg-[#04060d] border border-white/10 overflow-x-auto max-h-[460px] text-[12px] leading-relaxed font-mono-tabular text-slate-200">
        <code>{currentFile.code}</code>
      </pre>
    </div>
  );
};
