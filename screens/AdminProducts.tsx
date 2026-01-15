
import React, { useState, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import TopStatusBar from '../components/TopStatusBar';
import { MOCK_PRODUCTS, CATEGORIES } from '../constants';
import { Product } from '../types';

const AdminProducts: React.FC = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'Todos' | 'Bajo stock' | 'Categoría'>('Todos');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [currentProduct, setCurrentProduct] = useState<Partial<Product>>({
    name: '', brand: '', price: 0, offerPrice: 0, offerDuration: '',
    description: '', category: 'celulares', subcategory: '', stock: 0,
    image: 'https://picsum.photos/400/400?tech'
  });

  const handleImageClick = () => fileInputRef.current?.click();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setCurrentProduct(prev => ({ ...prev, image: reader.result as string }));
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      setProducts(products.map(p => p.id === currentProduct.id ? { ...currentProduct as Product, status: (currentProduct.stock || 0) > 5 ? 'OK' : (currentProduct.stock || 0) > 0 ? 'BAJO STOCK' : 'AGOTADO' } : p));
      setIsEditing(false);
    } else {
      const product: Product = {
        ...currentProduct as Product,
        id: Math.random().toString(36).substr(2, 9),
        status: (currentProduct.stock || 0) > 5 ? 'OK' : (currentProduct.stock || 0) > 0 ? 'BAJO STOCK' : 'AGOTADO'
      };
      setProducts([product, ...products]);
      setIsAdding(false);
    }
    resetForm();
  };

  const resetForm = () => {
    setCurrentProduct({
      name: '', brand: '', price: 0, offerPrice: 0, offerDuration: '',
      description: '', category: 'celulares', subcategory: '', stock: 0,
      image: 'https://picsum.photos/400/400?tech'
    });
  };

  const handleEdit = (product: Product) => {
    setCurrentProduct(product);
    setIsEditing(true);
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Deseas eliminar este producto de forma permanente?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const filteredProducts = useMemo(() => {
    let result = products;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q));
    }

    if (activeFilter === 'Bajo stock') {
      result = result.filter(p => p.stock > 0 && p.stock <= 5);
    } else if (activeFilter === 'Categoría' && selectedCategoryFilter) {
      result = result.filter(p => p.category === selectedCategoryFilter);
    }

    return result;
  }, [products, searchQuery, activeFilter, selectedCategoryFilter]);

  const totalInventoryValue = products.reduce((acc, p) => acc + (p.price * p.stock), 0);

  return (
    <div className="pb-32 bg-slate-50 dark:bg-background-dark min-h-screen">
      <TopStatusBar />
      
      <header className="px-6 pt-6 pb-4 bg-white dark:bg-slate-900 sticky top-11 z-[40]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <button onClick={() => navigate('/admin')} className="p-1">
              <span className="material-symbols-outlined text-slate-400">arrow_back_ios_new</span>
            </button>
            <h1 className="text-xl font-black">Hachidori</h1>
          </div>
          <button 
            onClick={() => { resetForm(); setIsAdding(true); setIsEditing(false); }}
            className="bg-[#4f7261] text-white text-[10px] font-black px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-lg active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            AGREGAR PRODUCTO
          </button>
        </div>
        
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-4">Panel de Gestión</p>
        
        <div className="relative mb-6">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary">search</span>
          <input 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-3 pl-12 pr-12 text-xs focus:ring-2 focus:ring-primary font-medium" 
            placeholder="Buscar por nombre..." 
          />
        </div>

        <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-2">
          {(['Todos', 'Bajo stock', 'Categoría'] as const).map((filter) => (
            <button 
              key={filter} 
              onClick={() => {
                setActiveFilter(filter);
                if (filter !== 'Categoría') setSelectedCategoryFilter('');
              }}
              className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase transition-all whitespace-nowrap border-2 ${
                activeFilter === filter 
                ? 'bg-[#4f7261] text-white border-[#4f7261]' 
                : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-400'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {activeFilter === 'Categoría' && (
          <div className="mt-2 animate-in fade-in slide-in-from-top-2">
             <select 
               value={selectedCategoryFilter}
               onChange={(e) => setSelectedCategoryFilter(e.target.value)}
               className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl py-3 px-4 text-[10px] font-bold uppercase tracking-widest focus:ring-0 focus:border-primary"
             >
                <option value="">Seleccionar Colección...</option>
                {CATEGORIES.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
             </select>
          </div>
        )}
      </header>

      <main className="p-6 space-y-4">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white dark:bg-slate-800 p-4 rounded-[2.5rem] shadow-sm border border-slate-50 dark:border-slate-700 flex gap-4 animate-in fade-in duration-300">
            <div className="w-20 h-20 bg-slate-50 dark:bg-slate-700 rounded-3xl flex items-center justify-center p-3 relative shrink-0">
              <img src={product.image} className="max-w-full max-h-full object-contain" alt={product.name} />
            </div>
            <div className="flex-1 flex flex-col justify-between py-1 overflow-hidden">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-sm font-black text-slate-800 dark:text-white leading-tight mb-1 truncate">{product.name}</h3>
                  <p className="text-sm font-black text-primary mt-1">${product.price.toLocaleString()}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button 
                    onClick={() => handleEdit(product)}
                    className="w-8 h-8 bg-[#faedcd] dark:bg-slate-700 rounded-lg flex items-center justify-center active:scale-90"
                  >
                    <span className="material-symbols-outlined text-sm text-[#4f7261]">edit</span>
                  </button>
                  <button 
                    onClick={() => handleDelete(product.id)}
                    className="w-8 h-8 bg-red-50 dark:bg-red-900/20 rounded-lg flex items-center justify-center active:scale-90"
                  >
                    <span className="material-symbols-outlined text-sm text-red-400">delete</span>
                  </button>
                </div>
              </div>
              
              <div className="flex items-center justify-end mt-2">
                <div className="text-right">
                  <div className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-lg mb-0.5 ${
                    product.stock > 5 ? 'bg-green-50 text-green-500' : 
                    product.stock > 0 ? 'bg-orange-50 text-orange-500' : 'bg-slate-100 text-slate-400'
                  }`}>
                    {product.stock > 5 ? 'OK' : product.stock > 0 ? 'BAJO STOCK' : 'AGOTADO'}
                  </div>
                  <p className="text-[10px] font-bold text-slate-400">{product.stock} uds.</p>
                </div>
              </div>
            </div>
          </div>
        ))}
        {filteredProducts.length === 0 && (
          <div className="py-20 text-center opacity-30">
            <span className="material-symbols-outlined text-6xl">inventory_2</span>
            <p className="text-xs font-black uppercase mt-4">Sin resultados para este filtro</p>
          </div>
        )}
      </main>

      <div className="fixed bottom-24 right-6 left-6 flex justify-center z-[60] pointer-events-none">
        <div className="bg-[#4f7261] text-white px-6 py-4 rounded-3xl shadow-2xl flex items-center gap-4 border border-white/10 pointer-events-auto active:scale-95 transition-transform">
           <div className="bg-white/10 p-2 rounded-xl">
              <span className="material-symbols-outlined text-2xl">analytics</span>
           </div>
           <div className="flex flex-col">
              <span className="text-[9px] font-black uppercase tracking-widest opacity-70">VALOR TOTAL</span>
              <span className="text-xl font-black leading-none">${totalInventoryValue.toLocaleString()}</span>
           </div>
        </div>
      </div>

      {(isAdding || isEditing) && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end justify-center">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-t-[3rem] max-h-[90vh] overflow-y-auto p-8 animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black text-slate-800 dark:text-white">
                {isEditing ? 'Editar Producto' : 'Nuevo Producto'}
              </h2>
              <button onClick={() => { setIsAdding(false); setIsEditing(false); }} className="bg-slate-50 dark:bg-slate-800 p-2 rounded-full">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 pb-6">
              <div className="flex flex-col items-center">
                <div 
                  onClick={handleImageClick}
                  className="w-32 h-32 bg-[#faedcd] rounded-3xl flex flex-col items-center justify-center border-2 border-dashed border-primary/20 cursor-pointer overflow-hidden relative group"
                >
                  <img src={currentProduct.image} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-opacity">
                    <span className="material-symbols-outlined text-3xl">add_a_photo</span>
                    <span className="text-[8px] font-black uppercase">Cambiar</span>
                  </div>
                </div>
                <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Título del Producto</label>
                  <input required value={currentProduct.name} onChange={e => setCurrentProduct({...currentProduct, name: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-5 text-sm font-bold" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Marca</label>
                    <input required value={currentProduct.brand} onChange={e => setCurrentProduct({...currentProduct, brand: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-5 text-sm font-bold" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Colección</label>
                    <select 
                      value={currentProduct.category}
                      onChange={e => setCurrentProduct({...currentProduct, category: e.target.value})}
                      className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-5 text-sm font-bold"
                    >
                      {CATEGORIES.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Precio</label>
                    <input required type="number" value={currentProduct.price} onChange={e => setCurrentProduct({...currentProduct, price: Number(e.target.value)})} className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-5 text-sm font-bold" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Stock</label>
                    <input type="number" value={currentProduct.stock} onChange={e => setCurrentProduct({...currentProduct, stock: Number(e.target.value)})} className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-5 text-sm font-bold" />
                  </div>
                </div>
              </div>

              <button type="submit" className="w-full bg-[#4f7261] text-white font-black py-5 rounded-3xl shadow-xl uppercase tracking-widest text-[10px] active:scale-95 transition-all">
                {isEditing ? 'Actualizar Producto' : 'Publicar Producto'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
