
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const BottomNav: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const NavItem = ({ to, icon, label }: { to: string; icon: string; label: string }) => (
    <Link 
      to={to} 
      className={`flex flex-col items-center gap-1 flex-1 transition-all ${
        isActive(to) ? 'text-primary scale-110' : 'text-slate-400'
      }`}
    >
      <span 
        className="material-symbols-outlined" 
        style={{ fontVariationSettings: isActive(to) ? "'FILL' 1" : "'FILL' 0" }}
      >
        {icon}
      </span>
      <span className="text-[10px] font-bold">{label}</span>
    </Link>
  );

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-4 py-3 pb-6 flex justify-around items-center z-[50]">
      <NavItem to="/" icon="home" label="Inicio" />
      <NavItem to="/categories" icon="grid_view" label="Categorías" />
      <NavItem to="/favorites" icon="favorite" label="Favoritos" />
      <NavItem to="/account" icon="person" label="Mi Cuenta" />
    </nav>
  );
};

export default BottomNav;
