
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import TopStatusBar from '../components/TopStatusBar';
import { useCart } from '../context/CartContext';
import { Category } from '../types';

const AdminCategories: React.FC = () => {
  const navigate = useNavigate();
  const { categories, addCategory, removeCategory } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [newCat, setNewCat] = useState<Partial<Category>>({ 
    name: '', 
    slug: '', 
    icon: 'folder',
    image: '' 
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const cat: Category = {
      ...newCat as Category,
      id: Math.random().toString(36).substr(2, 9),
      slug: newCat.name?.toLowerCase().replace(/\s/g, '-') || 'new-cat'
    };
    addCategory(cat);
    setIsAdding(false);
    setNewCat({ name: '', slug: '', icon: 'folder', image: '' });
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Estás seguro de que deseas eliminar esta colección?')) {
      removeCategory(id);
    }
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewCat(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="pb-32 bg-slate-50 dark:bg-background-dark min-h-screen">
      <TopStatusBar />
      
      <header className="px-6 pt-6 pb-6 bg-white dark:bg-slate-900 sticky top-11 z-[40]">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-black text-slate-800 dark:text-white">Gestionar Colecciones</h1>
          <button 
            onClick={() => setIsAdding(true)}
            className="bg-primary text-white w-10 h-10 rounded-xl shadow-lg flex items-center justify-center active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-2xl">add</span>
          </button>
        </div>
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">ORGANIZACIÓN DE LA TIENDA</p>
      </header>

      <main className="px-4 py-6 space-y-4">
        {categories.map((cat) => (
          <div 
            key={cat.id} 
            className="bg-white dark:bg-slate-800 p-3 rounded-[2rem] shadow-sm border border-slate-50 dark:border-slate-700 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-beige/50 dark:bg-slate-700 rounded-2xl flex items-center justify-center overflow-hidden">
                {cat.image ? (
                  <img src={cat.image} className="w-full h-full object-cover" alt={cat.name} />
                ) : (
                  <span className="material-symbols-outlined text-primary text-2xl">{cat.icon}</span>
                )}
              </div>
              <div>
                <h3 className="font-black text-xs text-slate-800 dark:text-white uppercase tracking-wider">{cat.name}</h3>
                <p className="text-[10px] text-slate-300 font-bold lowercase tracking-tight mt-0.5">/{cat.slug}</p>
              </div>
            </div>
            
            <div className="flex gap-2 pr-2">
              <button className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-primary transition-colors active:scale-90">
                <span className="material-symbols-outlined text-lg">edit</span>
              </button>
              <button 
                onClick={() => handleDelete(cat.id)}
                className="w-8 h-8 bg-red-50 dark:bg-red-900/20 rounded-lg flex items-center justify-center text-red-400 hover:text-red-600 transition-colors active:scale-90"
              >
                <span className="material-symbols-outlined text-lg">delete</span>
              </button>
            </div>
          </div>
        ))}
      </main>

      {isAdding && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end justify-center">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-t-5xl p-8 animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black text-slate-800 dark:text-white">Nueva Colección</h2>
              <button onClick={() => setIsAdding(false)} className="bg-slate-100 dark:bg-slate-800 p-2 rounded-full">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <form onSubmit={handleAdd} className="space-y-6">
              <div className="flex flex-col items-center mb-2">
                <div 
                  onClick={handleImageClick}
                  className="w-24 h-24 bg-beige rounded-3xl flex flex-col items-center justify-center border-2 border-dashed border-primary/20 cursor-pointer overflow-hidden relative group"
                >
                  {newCat.image ? (
                    <img src={newCat.image} className="w-full h-full object-cover" alt="Preview" />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-primary/40">
                      <span className="material-symbols-outlined text-3xl">add_a_photo</span>
                      <span className="text-[8px] font-black uppercase mt-1">Subir Imagen</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <span className="material-symbols-outlined text-white">edit</span>
                  </div>
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*" 
                  onChange={handleFileChange} 
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nombre de la Colección</label>
                <input 
                  required 
                  value={newCat.name}
                  onChange={e => setNewCat({...newCat, name: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-5 text-sm font-bold" 
                  placeholder="Ej. Realidad Virtual" 
                />
              </div>
              
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Icono Fallback (Opcional)</label>
                <input 
                  value={newCat.icon}
                  onChange={e => setNewCat({...newCat, icon: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-5 text-sm font-bold" 
                  placeholder="Ej. home, person, settings..." 
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-primary text-white font-black py-5 rounded-3xl shadow-xl shadow-primary/20 uppercase tracking-widest text-xs active:scale-95 transition-all"
              >
                Crear Colección
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCategories;
