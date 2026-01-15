
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const AdminBottomNav: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const NavItem = ({ to, icon, label }: { to: string; icon: string; label: string }) => (
    <Link 
      to={to} 
      className={`flex flex-col items-center gap-1 flex-1 transition-all ${
        isActive(to) ? 'text-[#4f7261] scale-110' : 'text-slate-400'
      }`}
    >
      <span 
        className="material-symbols-outlined" 
        style={{ fontVariationSettings: isActive(to) ? "'FILL' 1" : "'FILL' 0" }}
      >
        {icon}
      </span>
      <span className="text-[9px] font-black uppercase tracking-tighter">{label}</span>
    </Link>
  );

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2 py-3 pb-6 flex justify-around items-center z-[50]">
      <NavItem to="/admin" icon="dashboard" label="Inicio" />
      <NavItem to="/admin/products" icon="inventory_2" label="Stock" />
      <NavItem to="/admin/categories" icon="grid_view" label="Coles" />
      <NavItem to="/admin/banners" icon="ad_units" label="Banners" />
      <NavItem to="/admin/shipping" icon="local_shipping" label="Zonas" />
      <NavItem to="/admin/settings" icon="settings" label="Ajustes" />
    </nav>
  );
};

export default AdminBottomNav;
