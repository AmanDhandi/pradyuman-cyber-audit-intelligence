import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Card } from '../ui/Card';

const compliancePulse = [
  { name: 'Compliant', value: 84, color: '#3b82f6' },
  { name: 'Gaps', value: 16, color: '#1e293b' },
];

export const CompliancePulse: React.FC = () => {
  return (
    <Card title="Compliance Mix" subtitle="Regulatory controls posture">
      <div className="h-52 w-full relative flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={compliancePulse}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={75}
              paddingAngle={4}
              dataKey="value"
              stroke="none"
            >
              {compliancePulse.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-bold font-mono text-white">84%</span>
          <span className="text-[10px] font-mono text-slate-400 uppercase">Aligned</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/[0.06] text-[11px] font-mono">
        <div className="flex items-center gap-2 text-slate-300">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          <span>NIST Validated</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <div className="w-2 h-2 rounded-full bg-slate-700" />
          <span>Gaps Detected</span>
        </div>
      </div>
    </Card>
  );
};
