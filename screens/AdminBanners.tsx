
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import TopStatusBar from '../components/TopStatusBar';
import { useCart } from '../context/CartContext';
import { Banner } from '../types';

const AdminBanners: React.FC = () => {
  const navigate = useNavigate();
  const { banners, updateBanner } = useCart();
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleEditClick = (banner: Banner) => {
    setEditingBanner({ ...banner });
  };

  const handleImageClick = () => fileInputRef.current?.click();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editingBanner) {
      const reader = new FileReader();
      reader.onloadend = () => setEditingBanner(prev => prev ? ({ ...prev, image: reader.result as string }) : null);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingBanner) {
      updateBanner(editingBanner);
      setEditingBanner(null);
    }
  };

  return (
    <div className="pb-32 bg-slate-50 dark:bg-background-dark min-h-screen">
      <TopStatusBar />
      
      <header className="px-6 pt-6 pb-6 bg-white dark:bg-slate-900 sticky top-11 z-[40] shadow-sm">
        <div className="flex items-center gap-3 mb-4">
           <button onClick={() => navigate('/admin')} className="p-1">
              <span className="material-symbols-outlined text-slate-400">arrow_back_ios_new</span>
           </button>
           <h1 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Administrar Promos</h1>
        </div>
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] leading-none">Manejo de slots Banner 1, 2 y 3</p>
      </header>

      <main className="px-6 py-6 space-y-8">
        {/* LISTING THE 3 SLOTS */}
        {['Banner 1', 'Banner 2', 'Banner 3'].map((label) => {
          const banner = banners.find(b => b.label === label);
          return (
            <div key={label} className="bg-white dark:bg-slate-800 rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-100 dark:border-slate-700 transition-all hover:scale-[1.02]">
              <div className="h-40 relative group">
                <img src={banner?.image} className="w-full h-full object-cover" alt={label} />
                <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-6">
                  <div className="bg-accent text-white text-[8px] font-black px-3 py-1 rounded-full w-fit mb-2 shadow-xl">
                    {label}
                  </div>
                  <h3 className="text-white font-black text-lg uppercase tracking-tighter leading-none">{banner?.title}</h3>
                </div>
                <button 
                  onClick={() => banner && handleEditClick(banner)}
                  className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white w-10 h-10 rounded-2xl flex items-center justify-center active:scale-90 transition-all hover:bg-primary"
                >
                  <span className="material-symbols-outlined">edit</span>
                </button>
              </div>
              <div className="p-6 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
                <div>
                   <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">{banner?.subtitle}</p>
                </div>
                <div className="flex items-center gap-2">
                   <div className={`w-2 h-2 rounded-full ${banner?.active ? 'bg-green-500 animate-pulse' : 'bg-slate-300'}`}></div>
                   <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{banner?.active ? 'En Línea' : 'Oculto'}</span>
                </div>
              </div>
            </div>
          );
        })}
      </main>

      {/* EDIT MODAL */}
      {editingBanner && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-end justify-center">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-t-5xl p-8 animate-in slide-in-from-bottom duration-500">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Editar {editingBanner.label}</h2>
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Actualiza la imagen y textos de la promo</p>
              </div>
              <button onClick={() => setEditingBanner(null)} className="bg-slate-100 dark:bg-slate-800 p-3 rounded-2xl active:rotate-90 transition-transform">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex flex-col items-center">
                <div 
                  onClick={handleImageClick}
                  className="w-full h-44 bg-beige rounded-[2.5rem] flex flex-col items-center justify-center border-2 border-dashed border-primary/10 cursor-pointer overflow-hidden relative shadow-inner group"
                >
                  <img src={editingBanner.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Preview" />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <div className="bg-white p-4 rounded-3xl shadow-2xl flex items-center gap-2">
                       <span className="material-symbols-outlined text-primary">add_a_photo</span>
                       <span className="text-[10px] font-black uppercase text-primary">Subir Nueva</span>
                    </div>
                  </div>
                </div>
                <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
              </div>

              <div className="space-y-5">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Título de la Promo</label>
                  <input required value={editingBanner.title} onChange={e => setEditingBanner({...editingBanner, title: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-6 text-sm font-bold shadow-inner" placeholder="Ej. Cyber Week Hachidori" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Subtítulo / Info Adicional</label>
                  <input required value={editingBanner.subtitle} onChange={e => setEditingBanner({...editingBanner, subtitle: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-6 text-sm font-bold shadow-inner" placeholder="Ej. Hasta 50% OFF en iPhones" />
                </div>
                <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl">
                   <input 
                    type="checkbox" 
                    id="active" 
                    checked={editingBanner.active} 
                    onChange={e => setEditingBanner({...editingBanner, active: e.target.checked})}
                    className="w-5 h-5 text-primary border-none rounded focus:ring-primary bg-white"
                   />
                   <label htmlFor="active" className="text-[10px] font-black uppercase tracking-widest cursor-pointer">Mostrar en la Tienda</label>
                </div>
              </div>

              <button type="submit" className="w-full bg-primary text-white font-black py-5 rounded-[2.5rem] shadow-2xl shadow-primary/20 uppercase tracking-widest text-xs active:scale-95 transition-all">
                Guardar Cambios
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBanners;
