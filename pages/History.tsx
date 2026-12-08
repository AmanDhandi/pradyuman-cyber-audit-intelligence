import React, { useState, useMemo } from 'react';
import { Search, Bug, Network, Scale } from 'lucide-react';
import { HistoryTable, ArtifactItem } from '../components/history/HistoryTable';

const initialArtifacts: ArtifactItem[] = [
  { id: 'PRD-SCN-9201', type: 'SCANS', target: 'nexus.internal.ai', date: '2026-03-12 14:22', status: 'Flagged', severity: 'High', score: 42 },
  { id: 'PRD-SCN-8114', type: 'SCANS', target: 'staging.api.io', date: '2026-02-28 09:10', status: 'Verified', severity: 'Low', score: 88 },
  { id: 'PRD-SCN-7742', type: 'SCANS', target: 'nexus.internal.ai', date: '2026-03-01 11:45', status: 'Flagged', severity: 'Medium', score: 58 },
  { id: 'PRD-LOG-4421', type: 'LOGS', target: 'Sentinel Edge-01', date: '2026-03-11 22:12', status: 'Verified', severity: 'Info', score: 100 },
  { id: 'PRD-LOG-4419', type: 'LOGS', target: 'Guardian Uplink', date: '2026-03-11 21:05', status: 'Verified', severity: 'Info', score: 99 },
  { id: 'PRD-POL-0422', type: 'POLICIES', target: 'AI Ethics Policy', date: '2026-03-10 16:30', status: 'Verified', severity: 'Info', score: 92 },
  { id: 'PRD-POL-1109', type: 'POLICIES', target: 'Remote Access Code', date: '2026-02-15 10:00', status: 'Verified', severity: 'Info', score: 84 },
];

const HistoryPage: React.FC = () => {
  const [tab, setTab] = useState<'SCANS' | 'LOGS' | 'POLICIES'>('SCANS');
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filtered = useMemo(() => {
    return initialArtifacts.filter(
      (item) =>
        item.type === tab &&
        (item.id.toLowerCase().includes(search.toLowerCase()) ||
          item.target.toLowerCase().includes(search.toLowerCase()))
    );
  }, [tab, search]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold font-mono tracking-tight text-white">Cryptographic Vault</h1>
          <p className="text-xs text-slate-400 mt-1">Immutable ledger of scans, logs, and compliance policies.</p>
        </div>
        <div className="flex bg-white/[0.04] p-1 rounded-lg border border-white/[0.08]">
          {(['SCANS', 'LOGS', 'POLICIES'] as const).map((t) => (
            <button
              key={t}
              onClick={() => { setTab(t); setSelectedIds([]); }}
              className={`px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                tab === t ? 'bg-blue-600 text-white font-medium' : 'text-slate-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          type="text"
          placeholder="Filter artifacts by ID or endpoint..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-[#0c121e] border border-white/[0.08] rounded-lg py-2.5 pl-10 pr-4 text-xs font-mono text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500"
        />
      </div>

      <HistoryTable
        artifacts={filtered}
        selectedIds={selectedIds}
        onToggleSelect={toggleSelect}
      />
    </div>
  );
};

export default HistoryPage;