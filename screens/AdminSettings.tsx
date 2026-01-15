
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopStatusBar from '../components/TopStatusBar';
import { useCart } from '../context/CartContext';

const AdminSettings: React.FC = () => {
  const navigate = useNavigate();
  const { config, updateConfig } = useCart();
  const [threshold, setThreshold] = useState(config.wholesaleThreshold);
  const [discount, setDiscount] = useState(config.wholesaleDiscount);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    updateConfig({
      wholesaleThreshold: threshold,
      wholesaleDiscount: discount
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleLogout = () => {
    if (confirm('¿Estás seguro de que deseas cerrar la sesión de administrador?')) {
      localStorage.removeItem('isAdminAuth');
      // Force reload to clean up state and redirect via App.tsx logic
      window.location.href = '/'; 
    }
  };

  return (
    <div className="pb-32 bg-slate-50 dark:bg-background-dark min-h-screen">
      <TopStatusBar />
      <header className="px-6 pt-6 pb-6 bg-white dark:bg-slate-900 border-b dark:border-slate-800 sticky top-11 z-[40]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-lg">settings</span>
             </div>
             <h1 className="logo-font font-bold text-lg">Ajustes Admin</h1>
          </div>
        </div>
        <h2 className="text-2xl font-black">Tienda Online</h2>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Configuración del sistema</p>
      </header>

      <main className="p-6 space-y-8">
        {/* Wholesale Settings */}
        <section className="bg-white dark:bg-slate-800 p-6 rounded-4xl shadow-sm border border-slate-100 dark:border-slate-700 space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="material-symbols-outlined text-accent">loyalty</span>
            <h3 className="font-black text-sm uppercase tracking-widest">Reglas de Mayorista</h3>
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Umbral de Dinero ($)</label>
              <input 
                type="number"
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-2xl py-4 px-5 text-sm font-bold focus:ring-2 focus:ring-primary" 
              />
              <p className="text-[9px] text-slate-400 mt-1">A partir de este monto se aplica el descuento.</p>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Descuento Mayorista (%)</label>
              <input 
                type="number"
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value))}
                className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-2xl py-4 px-5 text-sm font-bold focus:ring-2 focus:ring-primary" 
              />
            </div>
          </div>

          <button 
            onClick={handleSave}
            className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg transition-all active:scale-95 ${
              isSaved ? 'bg-green-500 text-white' : 'bg-primary text-white'
            }`}
          >
            {isSaved ? '¡Guardado!' : 'Guardar Cambios'}
          </button>
        </section>

        {/* Other Admin Tools */}
        <section className="space-y-4">
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Sesión</h3>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-between p-5 bg-red-50 dark:bg-red-900/20 text-red-500 rounded-2xl border border-red-100 dark:border-red-900/30 font-black uppercase text-xs tracking-widest active:scale-95 transition-all shadow-sm"
          >
            Cerrar Sesión Administrador
            <span className="material-symbols-outlined">logout</span>
          </button>
        </section>
      </main>
    </div>
  );
};

export default AdminSettings;
