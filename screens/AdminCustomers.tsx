
import React from 'react';
import { useNavigate } from 'react-router-dom';
import TopStatusBar from '../components/TopStatusBar';
import { MOCK_CUSTOMERS } from '../constants';

const AdminCustomers: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="pb-32 bg-slate-50 dark:bg-background-dark min-h-screen">
      <TopStatusBar />
      
      <header className="px-6 pt-6 pb-6 bg-white dark:bg-slate-900 border-b dark:border-slate-800 sticky top-11 z-[40]">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-lg">admin_panel_settings</span>
             </div>
             <h1 className="logo-font font-bold text-lg">Hachidori Admin</h1>
          </div>
          <button className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
            <span className="material-symbols-outlined text-primary">person_add</span>
          </button>
        </div>

        <div className="mb-6">
           <h2 className="text-2xl font-black mb-1">Clientes</h2>
           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Gestiona la base de datos de tu tienda</p>
        </div>

        <div className="relative mb-6">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
          <input className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl py-3 pl-12 pr-4 text-xs focus:ring-2 focus:ring-primary font-medium" placeholder="Buscar por nombre o email..." />
        </div>

        <div className="flex gap-2 overflow-x-auto hide-scrollbar">
          {['Todos', 'Nuevos', 'VIP', 'Inactivos'].map((filter, i) => (
            <button key={i} className={`px-5 py-2 rounded-xl text-[10px] font-bold uppercase transition-all flex items-center gap-1.5 ${
              i === 0 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white dark:bg-slate-800 border dark:border-slate-700 text-slate-400'
            }`}>
              {filter}
              {i === 2 && <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>}
            </button>
          ))}
        </div>
      </header>

      <main className="p-6 space-y-4">
        {MOCK_CUSTOMERS.map((customer) => (
          <div key={customer.id} className="bg-white dark:bg-slate-800 p-5 rounded-[2.5rem] shadow-sm border border-slate-100 dark:border-slate-700">
             <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-primary/10">
                  <img src={customer.avatar} className="w-full h-full object-cover" alt={customer.name} />
                </div>
                <div className="flex-1">
                   <div className="flex justify-between items-start">
                      <div>
                         <h3 className="font-black text-slate-800 dark:text-white leading-tight">{customer.name}</h3>
                         <p className="text-[10px] text-slate-400 font-bold lowercase">{customer.email}</p>
                         {customer.isVip && (
                            <span className="mt-1 inline-block bg-orange-50 text-orange-500 text-[8px] font-black uppercase px-2 py-0.5 rounded-lg border border-orange-100">VIP</span>
                         )}
                      </div>
                      <div className="text-right">
                         <p className="text-lg font-black text-primary leading-none">${customer.totalSpent.toLocaleString()}</p>
                         <p className="text-[9px] font-bold text-slate-400 uppercase mt-1">Gasto Total</p>
                      </div>
                   </div>
                </div>
             </div>
             
             <div className="pt-4 border-t border-slate-50 dark:border-slate-700 flex justify-between items-center">
                <div className="flex items-center gap-2">
                   <span className="material-symbols-outlined text-[14px] text-slate-300">calendar_today</span>
                   <p className="text-[10px] font-bold text-slate-400">Ultima compra: <span className="text-slate-600 dark:text-slate-300">{customer.lastPurchase}</span></p>
                </div>
                <button className="flex items-center gap-1 text-[10px] font-black text-primary active:scale-95 transition-transform uppercase tracking-wider">
                   Detalles <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                </button>
             </div>
          </div>
        ))}

        <div className="text-center py-6">
           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Mostrando 3 de 125 clientes registrados</p>
           <button className="bg-white dark:bg-slate-800 border dark:border-slate-700 px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest active:scale-95 transition-transform shadow-sm">
             Cargar más
           </button>
        </div>
      </main>
    </div>
  );
};

export default AdminCustomers;
