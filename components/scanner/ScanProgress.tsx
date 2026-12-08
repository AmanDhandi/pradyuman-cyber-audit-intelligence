import React from 'react';
import { Shield, Bug, FileCode, BrainCircuit, CheckCircle2, RefreshCw } from 'lucide-react';
import { Card } from '../ui/Card';

export const scanSteps = [
  { label: 'Headers & TLS', icon: Shield },
  { label: 'SQL Injection', icon: Bug },
  { label: 'Secret Leaks', icon: FileCode },
  { label: 'Neural Matrix', icon: BrainCircuit },
];

interface ScanProgressProps {
  currentStep: number;
}

export const ScanProgress: React.FC<ScanProgressProps> = ({ currentStep }) => {
  return (
    <Card title="Active Diagnostic Sequence" subtitle="Real-time scanning engine progress">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
        {scanSteps.map((step, idx) => {
          const Icon = step.icon;
          const isDone = currentStep > idx;
          const isRunning = currentStep === idx;

          return (
            <div
              key={step.label}
              className={`p-3.5 rounded-lg border transition-colors ${
                isRunning
                  ? 'bg-blue-500/10 border-blue-500/40 text-blue-400'
                  : isDone
                  ? 'bg-white/[0.02] border-emerald-500/30 text-emerald-400'
                  : 'bg-white/[0.01] border-white/[0.04] text-slate-500'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className="w-4 h-4" />
                {isDone ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ) : isRunning ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-blue-400" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                )}
              </div>
              <p className="text-xs font-mono font-medium truncate">{step.label}</p>
              <p className="text-[10px] font-mono text-slate-500 mt-0.5">
                {isDone ? 'Completed' : isRunning ? 'In Progress' : 'Queued'}
              </p>
            </div>
          );
        })}
      </div>
    </Card>
  );
};
