import React, { useState } from 'react';
import { Code2, Check, Copy } from 'lucide-react';
import { Vulnerability } from '../../types';
import { Badge } from '../ui/Badge';

interface FindingCardProps {
  vulnerability: Vulnerability;
}

export const FindingCard: React.FC<FindingCardProps> = ({ vulnerability: v }) => {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(v.remediation);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const badgeVariant = v.severity === 'Critical' ? 'rose' : v.severity === 'High' ? 'amber' : 'blue';

  return (
    <div className="minimal-card p-5 border border-white/[0.08] bg-[#0c121e]/80">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-2.5">
          <Badge label={`${v.severity} Risk`} variant={badgeVariant} dot />
          <span className="text-xs font-mono text-slate-500 font-semibold">{v.id}</span>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
          <span>Impact: <strong className="text-rose-400">{v.impact}/10</strong></span>
          <span>Exploit: <strong className="text-blue-400">{v.exploitability}/10</strong></span>
        </div>
      </div>

      <div className="mt-3">
        <h4 className="text-sm font-semibold text-white tracking-wide">{v.title}</h4>
        <p className="text-xs text-slate-400 mt-1 leading-relaxed">{v.description}</p>
      </div>

      <div className="flex flex-wrap gap-2 mt-3 text-[11px] font-mono">
        <span className="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-slate-400">
          OWASP: {v.owaspMapping}
        </span>
        <span className="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-slate-400">
          ISO: {v.isoMapping}
        </span>
      </div>

      <div className="mt-4 rounded-lg bg-[#070b14] border border-white/[0.06] overflow-hidden">
        <div className="px-3 py-1.5 bg-white/[0.02] border-b border-white/[0.06] flex items-center justify-between">
          <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
            <Code2 className="w-3.5 h-3.5 text-blue-400" />
            <span>Remediation Patch</span>
          </div>
          <button
            onClick={copyCode}
            className="text-[10px] font-mono text-blue-400 hover:text-white flex items-center gap-1 transition-colors"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
        <pre className="p-3 font-mono text-xs text-slate-300 overflow-x-auto leading-relaxed">
          {v.remediation}
        </pre>
      </div>
    </div>
  );
};
