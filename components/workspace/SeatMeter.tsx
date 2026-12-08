import React from 'react';
import { Plus } from 'lucide-react';
import { Card } from '../ui/Card';

interface SeatMeterProps {
  onOpenInvite: () => void;
}

export const SeatMeter: React.FC<SeatMeterProps> = ({ onOpenInvite }) => {
  return (
    <Card title="Seat Allocation" subtitle="Licensed node seats">
      <div className="flex flex-col items-center justify-center py-4">
        <div className="relative w-32 h-32 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90">
            <circle cx="50%" cy="50%" r="40%" stroke="rgba(255,255,255,0.06)" strokeWidth="10" fill="transparent" />
            <circle
              cx="50%"
              cy="50%"
              r="40%"
              stroke="#3b82f6"
              strokeWidth="10"
              fill="transparent"
              strokeDasharray="100 100"
              strokeDashoffset="60"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold font-mono text-white">8/20</span>
            <span className="text-[10px] font-mono text-slate-500 uppercase">Occupied</span>
          </div>
        </div>

        <button
          onClick={onOpenInvite}
          className="mt-4 w-full py-2 px-3 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-400 text-xs font-mono font-medium flex items-center justify-center gap-2 transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Authorize Node</span>
        </button>
      </div>
    </Card>
  );
};
