
import React from 'react';
import { Link } from 'react-router-dom';

const AccountPage: React.FC = () => {
  const menuItems = [
    { name: 'Mis Pedidos', icon: 'shopping_bag', path: '/orders' },
    { name: 'Direcciones de Envío', icon: 'location_on', path: '/addresses' },
    { name: 'Métodos de Pago', icon: 'credit_card', path: '/payment-methods' },
    { name: 'Notificaciones', icon: 'notifications', path: '/notifications' }
  ];

  return (
    <div className="pb-24 min-h-screen">
      <header className="bg-primary px-6 pt-12 pb-12 rounded-b-[40px] shadow-lg relative z-[40]">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-secondary rounded-full border-4 border-white/20 flex items-center justify-center overflow-hidden">
            <span className="material-symbols-outlined text-primary text-5xl">person</span>
          </div>
          <div className="flex flex-col">
            <h2 className="text-white text-2xl font-bold font-display">¡Hola, Javier!</h2>
            <p className="text-secondary/80 text-sm font-medium">javier.h@email.com</p>
          </div>
        </div>
      </header>
      
      <main className="px-4 -mt-6 relative z-[45]">
        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
          {menuItems.map((item, idx) => (
            <Link 
              key={idx} 
              to={item.path} 
              className="flex items-center justify-between p-4 border-b border-slate-50 dark:border-slate-700/50 active:bg-slate-50 dark:active:bg-slate-700 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined">{item.icon}</span>
                </div>
                <span className="font-semibold text-slate-700 dark:text-slate-200">{item.name}</span>
              </div>
              <span className="material-symbols-outlined text-slate-400">chevron_right</span>
            </Link>
          ))}
          <Link to="/logout-confirm" className="flex items-center justify-between p-4 active:bg-slate-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-red-500">logout</span>
              </div>
              <span className="font-semibold text-red-500">Cerrar Sesión</span>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default AccountPage;
