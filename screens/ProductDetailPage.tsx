
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, totalItems } = useCart();
  const product = MOCK_PRODUCTS.find(p => p.id === id);

  if (!product) {
    return <div className="p-10 text-center">Producto no encontrado.</div>;
  }

  return (
    <div className="pb-32 bg-white dark:bg-background-dark min-h-screen">
      <header className="bg-primary/95 backdrop-blur-md sticky top-0 z-[60] px-4 py-4 flex items-center justify-between text-secondary shadow-lg">
        <button onClick={() => navigate(-1)} className="flex items-center justify-center h-10 w-10 bg-white/10 rounded-xl active:scale-90 transition-transform">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h1 className="logo-font font-bold text-lg uppercase tracking-widest">Hachidori</h1>
        <button onClick={() => navigate('/cart')} className="relative h-10 w-10 flex items-center justify-center bg-white/10 rounded-xl active:scale-90 transition-transform">
          <span className="material-symbols-outlined">shopping_cart</span>
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-primary">
              {totalItems}
            </span>
          )}
        </button>
      </header>
      
      <main>
        <section className="bg-slate-50 dark:bg-slate-800/30 relative aspect-square flex items-center justify-center overflow-hidden">
          <img alt={product.name} className="w-full h-full object-contain p-12 mix-blend-multiply dark:mix-blend-normal" src={product.image} />
          <div className="absolute top-6 left-6 flex flex-col gap-2">
            {product.badges?.map((badge, i) => (
              <span key={i} className="bg-primary text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter shadow-lg">
                {badge}
              </span>
            ))}
          </div>
          <button className="absolute bottom-6 right-6 bg-white dark:bg-slate-700 p-4 rounded-full shadow-xl active:scale-90 transition-transform">
            <span className="material-symbols-outlined text-red-500 font-variation-fill-1">favorite</span>
          </button>
        </section>
        
        <section className="p-8 -mt-6 bg-white dark:bg-background-dark rounded-t-[3rem] relative z-10 shadow-2xl">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-primary font-black uppercase text-xs tracking-widest mb-1">{product.brand}</p>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white leading-tight">
                {product.name}
              </h2>
            </div>
          </div>
          
          <div className="flex items-baseline gap-4 mb-8">
            <span className="text-4xl font-black text-primary">${product.price.toLocaleString()}</span>
            {product.oldPrice && <span className="text-lg text-slate-300 line-through font-bold">${product.oldPrice.toLocaleString()}</span>}
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-black text-sm uppercase tracking-widest text-slate-400 mb-3">Descripción</h3>
              <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                {product.description}
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border dark:border-slate-700">
                <span className="material-symbols-outlined text-primary mb-2">verified</span>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Garantía</p>
                <p className="text-xs font-bold">12 Meses Oficial</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border dark:border-slate-700">
                <span className="material-symbols-outlined text-primary mb-2">local_shipping</span>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Entrega</p>
                <p className="text-xs font-bold">Gratis 24-48h</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-t border-slate-100 dark:border-slate-800 p-6 z-[60] flex gap-4">
        <button 
          onClick={() => addToCart(product)}
          className="flex-1 bg-primary text-white font-black py-5 rounded-[2rem] shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-sm"
        >
          <span className="material-symbols-outlined">add_shopping_cart</span>
          Agregar al Carrito
        </button>
      </div>
    </div>
  );
};

export default ProductDetailPage;
