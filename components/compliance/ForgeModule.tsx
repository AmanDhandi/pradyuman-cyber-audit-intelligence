import React, { useState } from 'react';
import { Sparkles, Loader2, Copy, Check } from 'lucide-react';
import { Card } from '../ui/Card';

export const ForgeModule: React.FC = () => {
  const [intel, setIntel] = useState('Fintech cloud-native startup processing credit card transactions in EU');
  const [framework, setFramework] = useState('ISO 27001');
  const [isGenerating, setIsGenerating] = useState(false);
  const [policyText, setPolicyText] = useState(
    '# INFORMATION SECURITY POLICY (ISO 27001 ALIGNED)\n\n## 1. PURPOSE & SCOPE\nThis policy establishes required controls for fintech payment processing under ISO/IEC 27001:2022.\n\n## 2. ACCESS CONTROLS\n- Multi-factor authentication enforced on all production bastion nodes.\n- Quarterly credential rotation and principle of least privilege.'
  );
  const [copied, setCopied] = useState(false);

  const handleForge = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setPolicyText(
        `# AUTONOMOUS SECURITY SPECIFICATION (${framework})\n\n## 1. INFRASTRUCTURE GOVERNANCE\nOrganization: ${intel}\nStatus: Enforced under ${framework} standard.\n\n## 2. CRYPTOGRAPHIC DATA INTEGRITY\n- Enforce TLS 1.3 for all internal microservice handshakes.\n- AES-256-GCM data at rest encryption.\n\n## 3. AUDIT AUDIBILITY\nAll system mutations must be recorded to the tamper-evident cryptographic ledger.`
      );
    }, 1200);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(policyText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-5">
        <Card title="Autonomous Policy Synthesis" subtitle="Synthesize enforceable legal and engineering policies">
          <div className="space-y-3 mt-3">
            <div>
              <label className="text-[10px] font-mono uppercase text-slate-400">Target Environment Spec</label>
              <textarea
                value={intel}
                onChange={(e) => setIntel(e.target.value)}
                rows={4}
                className="w-full mt-1 bg-white/[0.03] border border-white/[0.08] rounded-lg p-2.5 text-xs font-mono text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500"
              />
            </div>
            <button
              onClick={handleForge}
              disabled={isGenerating || !intel}
              className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              {isGenerating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
              <span>{isGenerating ? 'Synthesizing...' : 'Synthesize Policy'}</span>
            </button>
          </div>
        </Card>
      </div>

      <div className="lg:col-span-7">
        <Card
          title="Generated Policy Artifact"
          subtitle="Ready for board ratification and ISO lead auditor inspection"
          headerAction={
            <button
              onClick={handleCopy}
              className="text-xs font-mono text-blue-400 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          }
        >
          <pre className="mt-3 p-4 rounded-lg bg-[#070b14] border border-white/[0.06] text-xs font-mono text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[350px] overflow-y-auto">
            {policyText}
          </pre>
        </Card>
      </div>
    </div>
  );
};
