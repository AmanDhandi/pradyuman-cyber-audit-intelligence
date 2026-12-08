import React, { useState, useEffect } from 'react';
import { GuardianStats } from '../components/guardian/GuardianStats';
import { TelemetryChart } from '../components/guardian/TelemetryChart';
import { GuardianLedger } from '../components/guardian/GuardianLedger';
import { SecurityLog } from '../types';

const generateMockLog = (source: string): SecurityLog => {
  const events = [
    'Memory segment parity check: OK',
    'Heuristic analyzer: 0.02ms latency',
    'Local stack frame encrypted',
    'System call hook validated',
    'Kernel level heartbeat synced',
  ];
  const isThreat = Math.random() > 0.9;
  return {
    id: Math.random().toString(36).substring(2, 9),
    timestamp: new Date().toLocaleTimeString('en-GB', { hour12: false }),
    source,
    event: isThreat ? 'ANOMALY_NEUTRALIZED: Packet scrubbed' : events[Math.floor(Math.random() * events.length)],
    integrityHash: 'PRAD-' + Math.random().toString(36).substring(2, 6).toUpperCase(),
    status: isThreat ? 'Threat' : 'Clean',
  };
};

const GuardianMonitoring: React.FC = () => {
  const [mode, setMode] = useState<'AGENT' | 'UPLINK'>('AGENT');
  const [logs, setLogs] = useState<SecurityLog[]>(() =>
    Array.from({ length: 6 }, () => generateMockLog('ENCLAVE-01'))
  );
  const [graphData, setGraphData] = useState<{ time: string; rps: number; threat: number }[]>(() =>
    Array.from({ length: 20 }, (_, i) => ({
      time: `${i}s`,
      rps: 180 + Math.floor(Math.random() * 40),
      threat: Math.random() > 0.85 ? 40 : 0,
    }))
  );

  useEffect(() => {
    const timer = setInterval(() => {
      const hasAnomaly = Math.random() > 0.85;
      setGraphData((prev) => [
        ...prev.slice(1),
        {
          time: new Date().toLocaleTimeString(),
          rps: 190 + Math.floor(Math.random() * 35),
          threat: hasAnomaly ? 45 : 0,
        },
      ]);
      setLogs((prev) => [generateMockLog(mode === 'AGENT' ? 'ENCLAVE-01' : 'EDGE-UPLINK'), ...prev.slice(0, 7)]);
    }, 1800);
    return () => clearInterval(timer);
  }, [mode]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold font-mono tracking-tight text-white">Guardian Sentinel</h1>
          <p className="text-xs text-slate-400 mt-1">Autonomous threat isolation and kernel-level trace stream.</p>
        </div>
        <div className="flex bg-white/[0.04] p-1 rounded-lg border border-white/[0.08]">
          <button
            onClick={() => setMode('AGENT')}
            className={`px-3 py-1 rounded text-xs font-mono ${mode === 'AGENT' ? 'bg-cyan-600 text-white font-medium' : 'text-slate-400'}`}
          >
            Agent Node
          </button>
          <button
            onClick={() => setMode('UPLINK')}
            className={`px-3 py-1 rounded text-xs font-mono ${mode === 'UPLINK' ? 'bg-cyan-600 text-white font-medium' : 'text-slate-400'}`}
          >
            Cloud Uplink
          </button>
        </div>
      </div>

      <GuardianStats />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <TelemetryChart data={graphData} />
        </div>
        <div className="lg:col-span-4">
          <GuardianLedger logs={logs} />
        </div>
      </div>
    </div>
  );
};

export default GuardianMonitoring;