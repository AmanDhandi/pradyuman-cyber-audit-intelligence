import React from 'react';

export type BadgeVariant = 'emerald' | 'rose' | 'amber' | 'blue' | 'slate' | 'cyan';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  dot?: boolean;
  className?: string;
}

const badgeStyles: Record<BadgeVariant, { bg: string; text: string; dotColor: string }> = {
  emerald: { bg: 'bg-emerald-500/10 border-emerald-500/20', text: 'text-emerald-400', dotColor: 'bg-emerald-400' },
  rose: { bg: 'bg-rose-500/10 border-rose-500/20', text: 'text-rose-400', dotColor: 'bg-rose-400' },
  amber: { bg: 'bg-amber-500/10 border-amber-500/20', text: 'text-amber-400', dotColor: 'bg-amber-400' },
  blue: { bg: 'bg-blue-500/10 border-blue-500/20', text: 'text-blue-400', dotColor: 'bg-blue-400' },
  cyan: { bg: 'bg-cyan-500/10 border-cyan-500/20', text: 'text-cyan-400', dotColor: 'bg-cyan-400' },
  slate: { bg: 'bg-slate-800/60 border-slate-700/40', text: 'text-slate-300', dotColor: 'bg-slate-400' },
};

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'blue',
  dot = false,
  className = '',
}) => {
  const styles = badgeStyles[variant] || badgeStyles.blue;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider font-semibold border ${styles.bg} ${styles.text} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${styles.dotColor}`} />}
      {label}
    </span>
  );
};
