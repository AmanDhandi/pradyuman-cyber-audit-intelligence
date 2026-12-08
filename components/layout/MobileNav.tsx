import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { navItems } from './Sidebar';

interface MobileNavProps {
  onOpenMenu: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ onOpenMenu }) => {
  const location = useLocation();
  const primaryItems = navItems.slice(0, 4);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#080d1a]/95 backdrop-blur-lg border-t border-white/[0.08] px-3 py-2 flex items-center justify-around lg:hidden">
      {primaryItems.map((item) => {
        const isActive = location.pathname === item.path;
        const Icon = item.icon;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center gap-1 p-1 transition-colors ${
              isActive ? 'text-blue-400' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="text-[9px] font-mono uppercase tracking-wider">{item.label}</span>
          </Link>
        );
      })}
      <button
        onClick={onOpenMenu}
        className="flex flex-col items-center gap-1 p-1 text-slate-400 hover:text-slate-200"
      >
        <Menu className="w-4 h-4" />
        <span className="text-[9px] font-mono uppercase tracking-wider">Menu</span>
      </button>
    </nav>
  );
};
