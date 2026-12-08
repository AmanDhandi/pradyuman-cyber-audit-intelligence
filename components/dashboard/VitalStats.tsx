import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ShieldCheck, ClipboardCheck, ShieldAlert } from 'lucide-react';
import { StatCard } from '../ui/StatCard';

const stats = [
  { label: 'Neural Risk Score', val: '44', sub: '+4 Risk', icon: AlertTriangle, variant: 'rose' as const },
  { label: 'Active Guards', val: '14', sub: '+1 Module', icon: ShieldCheck, variant: 'blue' as const },
  { label: 'Audit Readiness', val: '92%', sub: '+3% NIST', icon: ClipboardCheck, variant: 'emerald' as const },
  { label: 'Neural Flags', val: '02', sub: '+1 Critical', icon: ShieldAlert, variant: 'amber' as const },
];

export const VitalStats: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
        >
          <StatCard
            label={stat.label}
            value={stat.val}
            subValue={stat.sub}
            icon={stat.icon}
            variant={stat.variant}
          />
        </motion.div>
      ))}
    </div>
  );
};
