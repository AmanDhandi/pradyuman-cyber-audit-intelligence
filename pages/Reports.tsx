import React, { useState } from 'react';
import { FileText, Download, ShieldCheck, Printer, History, Loader2 } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

const Reports: React.FC = () => {
  const [isCompiling, setIsCompiling] = useState(false);
  const [reportReady, setReportReady] = useState(true);

  const handleCompile = () => {
    setIsCompiling(true);
    setReportReady(false);
    setTimeout(() => {
      setIsCompiling(false);
      setReportReady(true);
    }, 1200);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold font-mono tracking-tight text-white">Compliance Reports</h1>
          <p className="text-xs text-slate-400 mt-1">Export audit-ready cryptographic certification documents.</p>
        </div>
        <button
          onClick={handleCompile}
          disabled={isCompiling}
          className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-medium flex items-center gap-2 transition-colors disabled:opacity-50"
        >
          {isCompiling ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
          <span>{isCompiling ? 'Compiling Dossier...' : 'Compile Audit Report'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <Card title="Quarterly Information Security Review" subtitle="Validated against ISO 27001 & NIST CSF">
            <div className="space-y-2.5 mt-3">
              {[
                { label: 'Access Control Policies', status: 'Passed', variant: 'emerald' as const },
                { label: 'Cryptographic Protection Standards', status: 'Passed', variant: 'emerald' as const },
                { label: 'Incident Response Architecture', status: 'Review Needed', variant: 'amber' as const },
                { label: 'Third-Party Risk Management', status: 'Passed', variant: 'emerald' as const },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between p-2.5 rounded bg-white/[0.02] border border-white/[0.04] text-xs font-mono">
                  <span className="text-slate-300">{item.label}</span>
                  <Badge label={item.status} variant={item.variant} dot />
                </div>
              ))}
            </div>

            {reportReady && (
              <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between">
                <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> Ready for Export
                </span>
                <button className="px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-medium flex items-center gap-1.5 transition-colors">
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF Dossier</span>
                </button>
              </div>
            )}
          </Card>
        </div>

        <div className="lg:col-span-4">
          <Card title="Historical Exports" subtitle="Previously sealed files">
            <div className="space-y-2 mt-3 text-xs font-mono">
              {[
                { date: '2026-03-01', title: 'Q1 Full Audit' },
                { date: '2026-02-15', title: 'GDPR Compliance' },
                { date: '2026-01-28', title: 'Patch Verification' },
              ].map((h) => (
                <div key={h.title} className="p-2.5 rounded bg-white/[0.02] border border-white/[0.04] flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">{h.title}</p>
                    <p className="text-[10px] text-slate-500">{h.date}</p>
                  </div>
                  <Download className="w-3.5 h-3.5 text-slate-400 hover:text-white cursor-pointer" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Reports;
