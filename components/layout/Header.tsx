import React from 'react';
import { Menu, Bell, Shield, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HeaderProps {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  setMobileOpen: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  isSidebarOpen,
  toggleSidebar,
  setMobileOpen,
}) => {
  return (
    <header
      className={`fixed top-0 right-0 z-30 h-14 bg-[#090d16]/90 backdrop-blur-md border-b border-white/[0.08] px-4 md:px-6 flex items-center justify-between transition-all duration-200 left-0 ${
        isSidebarOpen ? 'lg:left-64' : 'lg:left-20'
      }`}
    >
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden p-1.5 text-slate-400 hover:text-white rounded-md hover:bg-white/[0.05]"
        >
          <Menu className="w-5 h-5" />
        </button>
        <button
          onClick={toggleSidebar}
          className="hidden lg:flex p-1.5 text-slate-400 hover:text-white rounded-md hover:bg-white/[0.05]"
        >
          <Menu className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2 pl-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-300">
            SYSTEM_ONLINE
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded bg-white/[0.04] border border-white/[0.06] text-[11px] font-mono text-slate-400">
          <span>ENCLAVE:</span>
          <span className="text-blue-400 font-bold">8B42-FF19</span>
        </div>
        <button className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.05] relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-rose-500 rounded-full" />
        </button>
        <Link
          to="/audit"
          className="px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-400 text-xs font-mono font-medium flex items-center gap-1.5 transition-colors"
        >
          <span>Run Scan</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </header>
  );
};
