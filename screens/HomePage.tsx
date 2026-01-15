
import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';

// HomePage component provides the main shopping interface with search, categories, and featured products.
const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { addToCart, totalItems, totalPrice, banners, categories } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('Todas');

  // Filter products based on search query and selected category
  const filteredProducts = useMemo(() => {
    let result = MOCK_PRODUCTS;
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.brand.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      );
    }
    if (selectedCat !== 'Todas') {
      result = result.filter(p => p.category.toLowerCase() === selectedCat.toLowerCase());
    }
    return result;
  }, [searchQuery, selectedCat]);

  return (
    <div className="pb-28 bg-background-light dark:bg-background-dark">
      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div className="bg-accent py-2 px-4 text-center overflow-hidden whitespace-nowrap">
        <p className="text-[10px] font-black uppercase text-white tracking-[0.2em] animate-pulse">
          ¡Cuponera Sorpresa! Descuentos de hasta $30.000 <span className="underline ml-2 cursor-pointer">Ver más</span>
        </p>
      </div>

      {/* 2. MAIN HEADER */}
      <header className="bg-primary sticky top-0 z-[50] shadow-xl">
        <div className="px-4 pt-4 pb-2 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={() => navigate('/')} className="active:scale-90 transition-transform bg-white/10 p-1.5 rounded-xl">
                <span className="material-symbols-outlined text-secondary text-lg">arrow_back</span>
              </button>
              <div className="flex flex-col">
                <h1 className="logo-font text-secondary font-black text-2xl leading-none">HACHIDORI</h1>
                <p className="text-[8px] text-secondary/60 tracking-widest uppercase font-bold">Importados Premium</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="w-10"></div>
              
              <Link to="/account" className="p-2 text-secondary/80 hover:text-secondary transition-colors">
                <span className="material-symbols-outlined text-2xl">person</span>
              </Link>
              <Link to="/notifications" className="p-2 text-secondary/80 hover:text-secondary transition-colors">
                <span className="material-symbols-outlined text-2xl">notifications</span>
              </Link>
              <Link to="/favorites" className="p-2 text-secondary/80 hover:text-secondary transition-colors">
                <span className="material-symbols-outlined text-2xl">favorite</span>
              </Link>
              <Link to="/cart" className="flex items-center gap-2 bg-beige text-primary px-3 py-2 rounded-2xl shadow-inner border border-primary/10">
                <span className="material-symbols-outlined text-xl">shopping_cart</span>
                <span className="text-xs font-black">${totalPrice.toLocaleString()}</span>
                {totalItems > 0 && (
                  <div className="bg-red-500 text-white text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center -ml-1">
                    {totalItems}
                  </div>
                )}
              </Link>
            </div>
          </div>
          
          {/* SEARCH WITH CATEGORY DROPDOWN */}
          <div className="flex gap-2">
            <div className="relative flex-1 group">
              <div className="absolute left-0 top-0 bottom-0 flex items-center pl-3 border-r border-slate-100 pr-2 my-2 pointer-events-none">
                <select 
                  className="bg-transparent text-[10px] font-black uppercase border-none focus:ring-0 text-slate-400 py-0 pl-0 pr-6"
                  value={selectedCat}
                  onChange={(e) => setSelectedCat(e.target.value)}
                >
                  <option>Todas</option>
                  {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border-none rounded-2xl py-3.5 pl-24 pr-10 text-sm focus:ring-4 focus:ring-accent/20 placeholder:text-slate-300 font-semibold shadow-inner" 
                placeholder="Busca el producto de tus sueños..." 
                type="text"
              />
              <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-primary opacity-40">search</span>
            </div>
          </div>
        </div>

        <nav className="flex items-center gap-6 px-6 py-3 overflow-x-auto hide-scrollbar border-t border-white/5 bg-primary/30 backdrop-blur-sm">
          <Link to="/categories" className="flex items-center gap-2 text-[10px] font-black text-secondary/80 uppercase tracking-widest whitespace-nowrap">
            <span className="material-symbols-outlined text-sm">menu</span>
            Categorías
          </Link>
          <button className="text-[10px] font-black text-secondary/80 uppercase tracking-widest whitespace-nowrap hover:text-accent transition-colors">Ofertas</button>
          <button className="text-[10px] font-black text-secondary/80 uppercase tracking-widest whitespace-nowrap hover:text-accent transition-colors">Más Vendidos</button>
          <button className="text-[10px] font-black text-secondary/80 uppercase tracking-widest whitespace-nowrap hover:text-accent transition-colors">Notebooks</button>
          <button className="text-[10px] font-black text-secondary/80 uppercase tracking-widest whitespace-nowrap hover:text-accent transition-colors">Gaming</button>
          <button className="text-[10px] font-black text-secondary/80 uppercase tracking-widest whitespace-nowrap hover:text-accent transition-colors">Outlet</button>
        </nav>
      </header>

      <main className="mt-4">
        {/* CAROUSEL / PROMOS */}
        <section className="px-4 mb-6">
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory hide-scrollbar">
            {banners.filter(b => b.active).map((banner) => (
              <div 
                key={banner.id} 
                className="relative min-w-full h-48 md:h-64 rounded-4xl overflow-hidden bg-slate-200 snap-center shadow-2xl border border-white/10 group"
              >
                <img 
                  alt={banner.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  src={banner.image}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent z-10"></div>
                <div className="absolute inset-0 z-20 flex flex-col justify-center px-10">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="bg-accent text-white text-[8px] font-black px-3 py-1 rounded-full uppercase tracking-tighter shadow-xl shine-effect">
                      {banner.label}
                    </div>
                    <div className="w-1 h-1 bg-white rounded-full opacity-40"></div>
                    <div className="text-[8px] text-white/60 font-black uppercase tracking-widest">Exclusivo Hachidori</div>
                  </div>
                  <h2 className="text-white text-3xl font-black leading-tight max-w-[250px] font-display uppercase tracking-tighter">
                    {banner.title}
                  </h2>
                  <p className="text-secondary/80 text-xs font-bold mt-2 uppercase tracking-wide">
                    {banner.subtitle}
                  </p>
                  <button 
                    onClick={() => navigate('/categories')}
                    className="mt-6 bg-white text-primary font-black px-8 py-3 rounded-2xl text-[10px] w-fit shadow-2xl active:scale-95 transition-all uppercase tracking-widest hover:bg-secondary"
                  >
                    Comprar Ahora
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PRODUCTS GRID */}
        <section className="px-4 mb-8">
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-xl font-black uppercase tracking-tighter dark:text-white">Productos Destacados</h3>
            <Link to="/categories" className="text-xs font-black text-primary uppercase underline">Ver todos</Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {filteredProducts.map(product => (
              <div key={product.id} className="bg-white dark:bg-slate-800 rounded-4xl p-4 shadow-xl border border-slate-50 dark:border-slate-700 flex flex-col group overflow-hidden">
                <div className="bg-beige/20 rounded-3xl p-4 mb-4 cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}>
                  <img 
                    alt={product.name} 
                    className="w-full h-32 object-contain group-hover:scale-110 transition-transform" 
                    src={product.image} 
                  />
                </div>
                <h4 className="text-xs font-black text-slate-800 dark:text-slate-100 mb-1 line-clamp-2 h-8 leading-snug">
                  {product.name}
                </h4>
                <p className="text-primary font-black text-sm mb-4">${product.price.toLocaleString()}</p>
                <button 
                  onClick={() => addToCart(product)}
                  className="w-full bg-primary text-white py-3 rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md shadow-primary/20"
                >
                  <span className="material-symbols-outlined text-sm">add</span>
                  <span className="text-[10px] font-black uppercase">Carrito</span>
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;
