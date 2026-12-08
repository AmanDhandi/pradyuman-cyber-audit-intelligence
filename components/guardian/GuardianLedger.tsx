import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hash, Eye } from 'lucide-react';
import { SecurityLog } from '../../types';
import { Card } from '../ui/Card';

interface GuardianLedgerProps {
  logs: SecurityLog[];
}

export const GuardianLedger: React.FC<GuardianLedgerProps> = ({ logs }) => {
  return (
    <Card
      title="Active Node Ledger"
      subtitle="Surveillance trace feed"
      headerAction={
        <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400">
          <Eye className="w-3 h-3 text-cyan-400" />
          <span>REALTIME</span>
        </div>
      }
    >
      <div className="space-y-2 mt-2 font-mono text-xs max-h-[380px] overflow-y-auto pr-1">
        <AnimatePresence mode="popLayout">
          {logs.map((log) => {
            const isThreat = log.status === 'Threat';
            return (
              <motion.div
                key={log.id}
                layout
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`p-2.5 rounded-lg border text-xs transition-colors ${
                  isThreat
                    ? 'bg-rose-500/10 border-rose-500/30'
                    : 'bg-white/[0.02] border-white/[0.04]'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
                  <span>[{log.timestamp}]</span>
                  <span className="flex items-center gap-1 text-slate-400">
                    <Hash className="w-3 h-3" />
                    {log.integrityHash}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] uppercase font-bold ${isThreat ? 'text-rose-400' : 'text-blue-400'}`}>
                    {log.source}
                  </span>
                  <span className="text-slate-300 truncate">{log.event}</span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </Card>
  );
};
