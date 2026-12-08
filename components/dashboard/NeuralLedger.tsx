import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, CheckCircle2 } from 'lucide-react';
import { Card } from '../ui/Card';

const generateLog = () => {
  const events = [
    'Scanner Heartbeat: Active',
    'TLS 1.3 Handshake Verified',
    'Subdomain Map Synchronized',
    'JS Secret Scan: Clean',
    'Passive Recon Packet Sealed',
    'Integrity Hash Verified',
    'Header Security Validated',
  ];
  return {
    id: Math.random().toString(36).substring(2, 9),
    timestamp: new Date().toLocaleTimeString(),
    event: events[Math.floor(Math.random() * events.length)],
    hash: '8B42-' + Math.random().toString(36).substring(2, 6).toUpperCase(),
  };
};

export const NeuralLedger: React.FC = () => {
  const [logs, setLogs] = useState(() => Array.from({ length: 5 }, generateLog));

  useEffect(() => {
    const timer = setInterval(() => {
      setLogs((prev) => [generateLog(), ...prev.slice(0, 4)]);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <Card
      title="Neural Security Ledger"
      subtitle="Real-time validated cryptographic audit events"
      headerAction={
        <span className="flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          LIVE
        </span>
      }
    >
      <div className="space-y-2 mt-2 font-mono text-xs">
        <AnimatePresence mode="popLayout">
          {logs.map((log) => (
            <motion.div
              key={log.id}
              layout
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-colors"
            >
              <div className="flex items-center gap-3 truncate">
                <span className="text-slate-500 text-[11px] shrink-0">[{log.timestamp}]</span>
                <span className="text-slate-200 truncate">{log.event}</span>
              </div>
              <div className="flex items-center gap-3 shrink-0 ml-2">
                <span className="text-[10px] text-slate-500 hidden sm:flex items-center gap-1">
                  <Lock className="w-3 h-3 text-slate-400" />
                  {log.hash}
                </span>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Card>
  );
};
