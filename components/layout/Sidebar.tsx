import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Shield, LayoutDashboard, Search, Activity, 
  ShieldCheck, History as HistoryIcon, LayoutGrid, FileText, User, X
} from 'lucide-react';

export const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Search, label: 'Audit Scanner', path: '/audit' },
  { icon: Activity, label: 'Guardian', path: '/guardian' },
  { icon: ShieldCheck, label: 'Compliance', path: '/compliance' },
  { icon: HistoryIcon, label: 'Vault', path: '/history' },
  { icon: LayoutGrid, label: 'Workspace', path: '/workspace' },
  { icon: FileText, label: 'Reports', path: '/reports' },
];

interface SidebarProps {
  isOpen: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onCloseMobile }) => {
  const location = useLocation();

  return (
    <div className="flex flex-col h-full p-4 justify-between bg-[#080d1a] border-r border-white/[0.08]">
      <div>
        <div className="flex items-center justify-between px-2 mb-8 h-10">
          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
              <Shield className="w-4 h-4" />
            </div>
            {isOpen && (
              <span className="font-mono text-sm font-bold tracking-wider text-white">
                PRADYUMAN
              </span>
            )}
          </Link>
          {onCloseMobile && (
            <button onClick={onCloseMobile} className="lg:hidden text-slate-400 hover:text-white p-1">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onCloseMobile}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-mono transition-colors ${
                  isActive
                    ? 'bg-blue-600/15 text-blue-400 font-semibold border border-blue-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {isOpen && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-white/[0.06] px-2">
        <Link
          to="/profile"
          onClick={onCloseMobile}
          className="flex items-center gap-3 py-2 text-slate-400 hover:text-white transition-colors"
        >
          <div className="w-7 h-7 rounded-lg bg-slate-800 border border-white/[0.1] flex items-center justify-center text-slate-300">
            <User className="w-3.5 h-3.5" />
          </div>
          {isOpen && (
            <div className="overflow-hidden">
              <p className="text-xs font-mono text-white truncate">Operator Node</p>
              <p className="text-[10px] font-mono text-emerald-400">SECURE</p>
            </div>
          )}
        </Link>
      </div>
    </div>
  );
};
