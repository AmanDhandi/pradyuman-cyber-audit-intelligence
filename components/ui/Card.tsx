import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  headerAction?: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  headerAction,
  title,
  subtitle,
}) => {
  return (
    <div className={`minimal-card p-6 border border-white/[0.08] bg-[#0c121e]/80 ${className}`}>
      {(title || headerAction) && (
        <div className="flex items-start justify-between pb-4 mb-4 border-b border-white/[0.06]">
          <div>
            {title && <h3 className="text-sm font-semibold tracking-wide text-white font-mono">{title}</h3>}
            {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
          </div>
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}
      {children}
    </div>
  );
};
