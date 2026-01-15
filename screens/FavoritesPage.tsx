
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import TopStatusBar from '../components/TopStatusBar';
import { MOCK_PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';

const FavoritesPage: React.FC = () => {
  const navigate = useNavigate();
  const { totalItems, totalPrice } = useCart();
  const favorites = MOCK_PRODUCTS.slice(0, 2);

  return (
    <div className="pb-28 bg-background-light dark:bg-background-dark min-h-screen">
      <TopStatusBar />
      <header className="bg-primary sticky top-11 z-[50] px-4 pt-2 pb-6 shadow-lg rounded-b-4xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <button onClick={() => navigate(-1)} className="mr-1 active:scale-90 transition-transform bg-white/10 p-1.5 rounded-xl">
              <span className="material-symbols-outlined text-secondary text-lg">arrow_back_ios_new</span>
            </button>
            <h1 className="logo-font text-secondary font-bold text-lg uppercase tracking-widest">Favoritos</h1>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/cart" className="flex items-center gap-2 bg-beige text-primary px-3 py-1.5 rounded-2xl shadow-inner border border-primary/10">
              <span className="material-symbols-outlined text-xl">shopping_cart</span>
              <div className="flex flex-col items-start leading-none">
                <span className="text-[8px] font-black uppercase opacity-60">Pagar</span>
                <span className="text-xs font-black">${totalPrice.toLocaleString()}</span>
              </div>
              {totalItems > 0 && (
                <div className="bg-red-500 text-white text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center -ml-1">
                  {totalItems}
                </div>
              )}
            </Link>
          </div>
        </div>
      </header>
      
      <main className="p-6 space-y-4">
        {favorites.length > 0 ? (
          favorites.map((item) => (
            <div key={item.id} className="bg-white dark:bg-slate-800 rounded-4xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 flex gap-4 animate-in fade-in slide-in-from-bottom-2">
              <div className="w-24 h-24 bg-beige/20 dark:bg-slate-700 rounded-3xl flex items-center justify-center shrink-0">
                <img alt={item.name} className="w-20 h-20 object-contain" src={item.image}/>
              </div>
              <div className="flex flex-col justify-between py-1 flex-1">
                <div>
                   <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mb-1">{item.brand}</p>
                   <h3 className="text-xs font-black leading-tight line-clamp-2">{item.name}</h3>
                   <p className="text-base font-black text-primary mt-2">${item.price.toLocaleString()}</p>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[9px] bg-green-50 text-green-500 font-black px-2 py-0.5 rounded-lg uppercase">En Stock</span>
                  <button className="w-8 h-8 rounded-full flex items-center justify-center text-slate-300 hover:text-red-500 transition-colors active:scale-90">
                    <span className="material-symbols-outlined text-lg">delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 opacity-30 flex flex-col items-center">
            <span className="material-symbols-outlined text-6xl mb-4">heart_broken</span>
            <p className="font-black uppercase tracking-widest text-xs">Sin favoritos aún</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default FavoritesPage;
