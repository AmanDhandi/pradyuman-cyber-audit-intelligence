import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Card } from '../ui/Card';

const riskTrajectory = [
  { name: 'Feb 05', risk: 82 },
  { name: 'Feb 12', risk: 74 },
  { name: 'Feb 19', risk: 88 },
  { name: 'Feb 26', risk: 65 },
  { name: 'Mar 05', risk: 42 },
  { name: 'Mar 12', risk: 58 },
  { name: 'Mar 19', risk: 44 },
];

export const IntegrityChart: React.FC = () => {
  return (
    <Card
      title="Integrity Vector"
      subtitle="Weekly risk normalization trajectory"
      headerAction={
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-blue-500" />
          <span className="text-[10px] font-mono uppercase text-slate-400">Risk Metric</span>
        </div>
      }
    >
      <div className="h-64 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={riskTrajectory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255, 255, 255, 0.05)" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} />
            <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                color: '#f8fafc',
                fontSize: '12px',
                fontFamily: 'monospace',
              }}
            />
            <Area type="monotone" dataKey="risk" stroke="#3b82f6" strokeWidth={2} fill="url(#colorRisk)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
