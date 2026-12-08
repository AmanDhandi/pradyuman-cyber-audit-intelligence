import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RefreshCw, Activity, History, ArrowRight } from 'lucide-react';
import { Card } from '../ui/Card';

const recentHistory = [
  { id: 'PRD-X941-ARC', target: 'nexus.internal.ai', status: 'Sealed', result: '94/100' },
  { id: 'PRD-L220-ARC', target: 'api.gateway.io', status: 'Sealed', result: '82/100' },
  { id: 'PRD-M004-ARC', target: 'auth.nexus.ai', status: 'Archived', result: 'Clean' },
];

export const ActionTerminal: React.FC = () => {
  const navigate = useNavigate();
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      navigate('/audit');
    }, 800);
  };

  return (
    <div className="flex flex-col gap-4 h-full">
      <Card title="Quick Scanner" subtitle="Initiate active target reconnaissance">
        <button
          onClick={handleScan}
          disabled={isScanning}
          className="w-full mt-2 py-3 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
        >
          {isScanning ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Activity className="w-4 h-4" />}
          {isScanning ? 'Synchronizing...' : 'Execute Audit'}
        </button>
      </Card>

      <Card
        title="Recent Vault Items"
        subtitle="Latest cryptographic artifacts"
        className="flex-1"
        headerAction={
          <button
            onClick={() => navigate('/history')}
            className="text-[10px] font-mono text-blue-400 hover:text-blue-300 flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        }
      >
        <div className="space-y-2.5 mt-1">
          {recentHistory.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate('/history')}
              className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] border border-white/[0.04] cursor-pointer transition-colors"
            >
              <div>
                <p className="text-xs font-mono font-medium text-slate-200">{item.id}</p>
                <p className="text-[10px] text-slate-500 truncate max-w-[140px]">{item.target}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-mono font-semibold text-white">{item.result}</p>
                <p className="text-[10px] text-emerald-400 uppercase font-mono">{item.status}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
