
import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_ORDERS } from '../constants';

const AdminDashboard: React.FC = () => {
  return (
    <div className="pb-28 bg-background-light dark:bg-background-dark min-h-screen">
      <header className="px-6 pt-10 flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
           <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <img className="h-6 w-6 object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUKsFGmykzuRQb6CWTzUAOlh-bc1Bs5HgZ10We0YHlovg-cGPYo3PiLKlrY1WGbngCWAuNg-Kt38AaZ29Kx4buQNhaO6gSYwhG98-A_05l3cL6KxWT-EGj0jOkz6dXexLOfsYPv-A7qH5yThuqI2eo5Y1pnOpjOfepjSsR2CqlZUbnkK126B7L0uy_G0lhiFDZrNRjJ9niOeCW2mpePNDR3qi6t_W46MEpHBFtFl0gbN2am4eV1ThJYMynAv1Q9P0TbbJp3Eoxyb4R" alt="Logo" />
           </div>
           <h1 className="logo-font font-bold text-lg">Hachidori</h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-slate-400">notifications</span>
          <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-sm">person</span>
          </div>
        </div>
      </header>

      <main className="px-6">
        <div className="mb-6">
          <h2 className="text-2xl font-black">Hola, Admin</h2>
          <p className="text-slate-400 text-sm font-medium">Resumen de hoy</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white dark:bg-slate-800 p-4 rounded-[2rem] shadow-sm border border-slate-50 dark:border-slate-700">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ventas</span>
              <span className="text-[10px] text-green-500 font-bold bg-green-50 px-1.5 py-0.5 rounded">+12%</span>
            </div>
            <p className="text-xl font-black text-slate-900 dark:text-white">$12,450</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-4 rounded-[2rem] shadow-sm border border-slate-50 dark:border-slate-700">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pedidos</span>
              <span className="material-symbols-outlined text-slate-300 text-sm">shopping_cart</span>
            </div>
            <p className="text-xl font-black text-slate-900 dark:text-white">24</p>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-black text-lg">Pedidos Recientes</h3>
            <Link to="/orders" className="text-primary text-xs font-bold">Ver todos</Link>
          </div>
          <div className="space-y-4">
            {MOCK_ORDERS.map((order) => (
              <div key={order.id} className="bg-white dark:bg-slate-800 p-4 rounded-3xl flex items-center gap-4 shadow-sm border border-slate-50 dark:border-slate-700">
                <div className="w-12 h-12 bg-slate-50 dark:bg-slate-700 rounded-2xl flex items-center justify-center overflow-hidden">
                  <img src={order.image} className="w-8 h-8 object-contain" alt={order.productName} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between">
                    <h4 className="text-[10px] font-black text-slate-400">#{order.id}</h4>
                    <span className="text-sm font-black">${order.price.toLocaleString()}</span>
                  </div>
                  <h5 className="text-xs font-bold text-slate-800 dark:text-white">{order.customerName}</h5>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
