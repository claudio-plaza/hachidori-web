
import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MOCK_PRODUCTS, CATEGORIES } from '../constants';
import { useCart } from '../context/CartContext';

const CategoryResultsPage: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart, totalItems, totalPrice } = useCart();
  
  const category = CATEGORIES.find(c => c.slug === slug);
  const products = MOCK_PRODUCTS.filter(p => p.category === slug);

  return (
    <div className="pb-28 bg-background-light dark:bg-background-dark min-h-screen">
      <header className="bg-primary sticky top-0 z-[50] px-4 pt-4 pb-6 shadow-lg rounded-b-4xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <button onClick={() => navigate(-1)} className="mr-1 active:scale-90 transition-transform bg-white/10 p-1.5 rounded-xl">
              <span className="material-symbols-outlined text-secondary text-lg">arrow_back_ios_new</span>
            </button>
            <h1 className="logo-font text-secondary font-bold text-lg uppercase tracking-widest">{category?.name || 'Productos'}</h1>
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
      
      <main className="p-4 mt-2">
        {products.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {products.map(product => (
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
        ) : (
          <div className="text-center py-20 opacity-30">
            <span className="material-symbols-outlined text-6xl mb-4">inventory_2</span>
            <p className="font-black uppercase tracking-widest text-xs">Sin stock en esta colección</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default CategoryResultsPage;
