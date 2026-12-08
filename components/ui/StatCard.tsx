import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  subValue?: string;
  icon: LucideIcon;
  variant?: 'blue' | 'rose' | 'emerald' | 'amber' | 'cyan';
  className?: string;
}

const variantStyles: Record<string, { iconBg: string; text: string; border: string }> = {
  blue: { iconBg: 'bg-blue-500/10 text-blue-400', text: 'text-blue-400', border: 'border-blue-500/20' },
  rose: { iconBg: 'bg-rose-500/10 text-rose-400', text: 'text-rose-400', border: 'border-rose-500/20' },
  emerald: { iconBg: 'bg-emerald-500/10 text-emerald-400', text: 'text-emerald-400', border: 'border-emerald-500/20' },
  amber: { iconBg: 'bg-amber-500/10 text-amber-400', text: 'text-amber-400', border: 'border-amber-500/20' },
  cyan: { iconBg: 'bg-cyan-500/10 text-cyan-400', text: 'text-cyan-400', border: 'border-cyan-500/20' },
};

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  subValue,
  icon: Icon,
  variant = 'blue',
  className = '',
}) => {
  const styles = variantStyles[variant] || variantStyles.blue;

  return (
    <div className={`minimal-card p-5 border border-white/[0.08] bg-[#0c121e]/80 ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-[11px] font-medium tracking-wider uppercase text-slate-400 font-mono">
          {label}
        </span>
        <div className={`p-2 rounded-lg ${styles.iconBg}`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold tracking-tight text-white font-mono">
          {value}
        </span>
        {subValue && (
          <span className={`text-[11px] font-mono font-medium ${styles.text}`}>
            {subValue}
          </span>
        )}
      </div>
    </div>
  );
};
