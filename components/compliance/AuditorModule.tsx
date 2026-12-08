import React, { useRef, useState } from 'react';
import { FileSearch, FileUp, CheckCircle2, Loader2, Zap } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

export const AuditorModule: React.FC = () => {
  const [fileName, setFileName] = useState<string | null>('sec_policy_v2.pdf');
  const [framework, setFramework] = useState('ISO 27001');
  const [isScanning, setIsScanning] = useState(false);
  const [score, setScore] = useState<number | null>(84);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleScan = () => {
    setIsScanning(true);
    setScore(null);
    setTimeout(() => {
      setIsScanning(false);
      setScore(86);
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7">
        <Card title="Compliance Gap Auditor" subtitle="Inspect uploaded policy artifacts against regulatory frameworks">
          <input
            type="file"
            ref={fileRef}
            className="hidden"
            onChange={(e) => e.target.files?.[0] && setFileName(e.target.files[0].name)}
          />
          <div
            onClick={() => fileRef.current?.click()}
            className="mt-3 border border-dashed border-white/[0.1] hover:border-blue-500/50 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer transition-colors"
          >
            <FileUp className="w-8 h-8 text-blue-400 mb-2" />
            <p className="text-xs font-mono text-slate-300 font-medium">{fileName || 'Drop policy file (PDF, MD, DOCX)'}</p>
            <p className="text-[10px] text-slate-500 mt-1">Automatic regulatory clause extraction</p>
          </div>

          <div className="flex gap-2 mt-4">
            {['ISO 27001', 'ISO 42001', 'NIST CSF'].map((f) => (
              <button
                key={f}
                onClick={() => setFramework(f)}
                className={`flex-1 py-1.5 rounded text-xs font-mono border transition-colors ${
                  framework === f ? 'bg-blue-600/20 border-blue-500/40 text-blue-400 font-medium' : 'border-white/[0.08] text-slate-400'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <button
            onClick={handleScan}
            disabled={isScanning}
            className="w-full mt-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
          >
            {isScanning ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Zap className="w-3.5 h-3.5" />}
            <span>{isScanning ? 'Evaluating Controls...' : 'Audit Compliance Gaps'}</span>
          </button>
        </Card>
      </div>

      <div className="lg:col-span-5">
        <Card title="Readiness Scorecard" subtitle="Framework alignment evaluation">
          <div className="mt-3 flex items-baseline gap-3">
            <span className="text-5xl font-mono font-bold text-blue-400">{score ?? '--'}%</span>
            <span className="text-xs font-mono text-emerald-400">PASSED NIST CSF</span>
          </div>
          <div className="space-y-2 mt-5">
            {[
              { label: 'Access Control Logic', status: 'Compliant', variant: 'emerald' as const },
              { label: 'Cryptographic Protection', status: 'Compliant', variant: 'emerald' as const },
              { label: 'Vendor Supply Chain', status: 'Gap Detected', variant: 'amber' as const },
              { label: 'Incident Response SOP', status: 'Action Required', variant: 'rose' as const },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between p-2 rounded bg-white/[0.02] border border-white/[0.04] text-xs">
                <span className="text-slate-300 font-mono">{item.label}</span>
                <Badge label={item.status} variant={item.variant} dot />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
