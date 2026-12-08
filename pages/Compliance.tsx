import React, { useState } from 'react';
import { AuditorModule } from '../components/compliance/AuditorModule';
import { ForgeModule } from '../components/compliance/ForgeModule';

const CompliancePage: React.FC = () => {
  const [tab, setTab] = useState<'auditor' | 'forge'>('auditor');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold font-mono tracking-tight text-white">Autonomous Governance</h1>
          <p className="text-xs text-slate-400 mt-1">Audit compliance gaps and forge ISO/NIST aligned security frameworks.</p>
        </div>
        <div className="flex bg-white/[0.04] p-1 rounded-lg border border-white/[0.08] self-start sm:self-auto">
          <button
            onClick={() => setTab('auditor')}
            className={`px-3 py-1.5 rounded text-xs font-mono transition-colors ${
              tab === 'auditor' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400 hover:text-white'
            }`}
          >
            Policy Auditor
          </button>
          <button
            onClick={() => setTab('forge')}
            className={`px-3 py-1.5 rounded text-xs font-mono transition-colors ${
              tab === 'forge' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400 hover:text-white'
            }`}
          >
            Policy Forge
          </button>
        </div>
      </div>

      {tab === 'auditor' ? <AuditorModule /> : <ForgeModule />}
    </div>
  );
};

export default CompliancePage;