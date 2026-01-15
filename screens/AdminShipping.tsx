
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopStatusBar from '../components/TopStatusBar';
import { ShippingZone } from '../types';

const AdminShipping: React.FC = () => {
  const navigate = useNavigate();
  const [zones, setZones] = useState<ShippingZone[]>([
    { id: '1', name: 'Capital Federal', cost: 0, estimatedDays: '24h', active: true },
    { id: '2', name: 'GBA Norte', cost: 1500, estimatedDays: '2-3 días', active: true },
    { id: '3', name: 'Interior del País', cost: 3500, estimatedDays: '5-7 días', active: true }
  ]);
  const [isAdding, setIsAdding] = useState(false);
  const [newZone, setNewZone] = useState<Partial<ShippingZone>>({ name: '', cost: 0, estimatedDays: '' });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const zone: ShippingZone = {
      ...newZone as ShippingZone,
      id: Math.random().toString(36).substr(2, 9),
      active: true
    };
    setZones([...zones, zone]);
    setIsAdding(false);
    setNewZone({ name: '', cost: 0, estimatedDays: '' });
  };

  return (
    <div className="pb-32 bg-slate-50 dark:bg-background-dark min-h-screen">
      <TopStatusBar />
      <header className="px-6 pt-6 pb-6 bg-white dark:bg-slate-900 border-b dark:border-slate-800 sticky top-11 z-[40]">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-black">Zonas de Envío</h1>
          <button onClick={() => setIsAdding(true)} className="bg-primary text-white p-2.5 rounded-xl shadow-lg active:scale-95 transition-transform">
            <span className="material-symbols-outlined">add_road</span>
          </button>
        </div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Logística y distribución</p>
      </header>

      <main className="p-6 space-y-4">
        {zones.map((zone) => (
          <div key={zone.id} className="bg-white dark:bg-slate-800 p-5 rounded-4xl shadow-sm border border-slate-100 dark:border-slate-700">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-black text-sm uppercase tracking-widest">{zone.name}</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Estimado: {zone.estimatedDays}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-black text-primary">${zone.cost.toLocaleString()}</p>
                {zone.cost === 0 && <span className="text-[8px] font-black bg-green-100 text-green-600 px-2 py-0.5 rounded uppercase">Gratis</span>}
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-3 border-t border-slate-50 dark:border-slate-700">
               <button className="text-[10px] font-black text-primary uppercase tracking-widest">Editar</button>
               <button className="text-[10px] font-black text-red-500 uppercase tracking-widest">Eliminar</button>
            </div>
          </div>
        ))}
      </main>

      {isAdding && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end justify-center">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-t-5xl p-8 animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black text-slate-800 dark:text-white">Nueva Zona</h2>
              <button onClick={() => setIsAdding(false)} className="bg-slate-100 dark:bg-slate-800 p-2 rounded-full">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleAdd} className="space-y-6">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nombre de la Zona</label>
                <input required value={newZone.name} onChange={e => setNewZone({...newZone, name: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-3 px-4 text-sm font-bold" placeholder="Ej. Rosario y alrededores" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Costo ($)</label>
                  <input required type="number" value={newZone.cost} onChange={e => setNewZone({...newZone, cost: Number(e.target.value)})} className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-3 px-4 text-sm font-bold" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tiempo Estimado</label>
                  <input required value={newZone.estimatedDays} onChange={e => setNewZone({...newZone, estimatedDays: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-3 px-4 text-sm font-bold" placeholder="Ej. 2-4 días" />
                </div>
              </div>
              <button type="submit" className="w-full bg-primary text-white font-black py-5 rounded-3xl shadow-xl uppercase tracking-widest">Guardar Zona</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminShipping;
