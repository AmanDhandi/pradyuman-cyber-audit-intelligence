import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Activity, ShieldCheck, ArrowRight, Zap, Terminal } from 'lucide-react';
import { Card } from '../components/ui/Card';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#090d16] text-white">
      <header className="h-16 px-6 border-b border-white/[0.08] flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center gap-2.5 font-mono text-sm font-bold tracking-wider">
          <div className="w-7 h-7 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Shield className="w-4 h-4" />
          </div>
          <span>PRADYUMAN</span>
        </div>
        <Link
          to="/login"
          className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-medium transition-colors"
        >
          Enter Platform &rarr;
        </Link>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-mono text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Cyber Audit Intelligence v4.2
          </span>
          <h1 className="text-4xl md:text-5xl font-mono font-bold tracking-tight text-white leading-tight">
            Autonomous Cyber Audit & Security Intelligence
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed font-sans">
            Minimalist, deterministic cyber scrutiny. Continuously audits live endpoints, extracts source vulnerabilities, and verifies compliance against NIST CSF and ISO 27001.
          </p>
          <div className="pt-2 flex items-center justify-center gap-3">
            <Link
              to="/dashboard"
              className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-semibold flex items-center gap-2 transition-colors"
            >
              <span>Launch Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/audit"
              className="px-6 py-3 rounded-lg bg-white/[0.05] hover:bg-white/[0.08] border border-white/[0.08] text-slate-200 text-xs font-mono font-medium transition-colors"
            >
              Scanner Demo
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16">
          <Card title="Passive Reconnaissance" subtitle="Continuous discovery without service disruption">
            <Activity className="w-6 h-6 text-cyan-400 mb-2" />
            <p className="text-xs text-slate-400 leading-relaxed">
              Real-time header inspection, TLS 1.3 handshake verification, and subdomain asset inventory.
            </p>
          </Card>
          <Card title="AI Diagnostic Synthesis" subtitle="Deep vulnerability correlation">
            <Zap className="w-6 h-6 text-blue-400 mb-2" />
            <p className="text-xs text-slate-400 leading-relaxed">
              Automated patch suggestions with code-level remediation snippets and exploit score calculations.
            </p>
          </Card>
          <Card title="Regulatory Mapping" subtitle="ISO 27001 & NIST CSF standard controls">
            <ShieldCheck className="w-6 h-6 text-emerald-400 mb-2" />
            <p className="text-xs text-slate-400 leading-relaxed">
              Translates technical findings directly into auditable legal policy documents for lead certifying bodies.
            </p>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
