
import React from 'react';
import { useNavigate } from 'react-router-dom';
import TopStatusBar from '../components/TopStatusBar';
import { MOCK_ADDRESSES } from '../constants';

const AddressesPage: React.FC = () => {
  const navigate = useNavigate();
  
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col">
      <TopStatusBar />
      <header className="px-6 py-4 flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-zinc-800 shadow-sm border border-slate-100 dark:border-zinc-700 active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-slate-600">arrow_back_ios_new</span>
        </button>
        <h1 className="text-xl font-bold tracking-tight">Direcciones</h1>
      </header>
      
      <main className="flex-1 px-6 py-4 space-y-4">
        {MOCK_ADDRESSES.map((addr) => (
          <div key={addr.id} className={`p-5 rounded-xl border-2 ${addr.isDefault ? 'border-primary bg-emerald-50/30 dark:bg-primary/10' : 'border-slate-100'}`}>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary">{addr.icon}</span>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-lg">{addr.label}</h3>
                  {addr.isDefault && (
                    <span className="px-2 py-0.5 rounded text-[10px] bg-primary text-white uppercase font-bold">Predeterminado</span>
                  )}
                </div>
                <p className="text-slate-500 text-sm mt-1">{addr.address}</p>
              </div>
            </div>
          </div>
        ))}
        
        <button className="w-full py-4 border-2 border-dashed border-slate-300 dark:border-zinc-700 rounded-xl flex items-center justify-center gap-2 text-slate-500 active:bg-slate-50">
          <span className="material-symbols-outlined">add_location_alt</span>
          <span className="font-semibold">+ Agregar nueva dirección</span>
        </button>
      </main>
      
      <div className="p-6 bg-white dark:bg-zinc-900 border-t sticky bottom-0">
        <button onClick={() => navigate(-1)} className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-transform">Confirmar</button>
      </div>
    </div>
  );
};

export default AddressesPage;
