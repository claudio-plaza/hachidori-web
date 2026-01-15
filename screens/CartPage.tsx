
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeFromCart, totalPrice, subtotalPrice, totalItems, isWholesale, config, shippingCost, freeShippingThreshold } = useCart();

  const diffForFreeShipping = freeShippingThreshold - (subtotalPrice - (isWholesale ? (subtotalPrice * config.wholesaleDiscount / 100) : 0));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-background-dark pb-32">
      <header className="bg-white dark:bg-slate-900 px-4 py-4 sticky top-0 z-[50] flex items-center justify-between border-b dark:border-slate-800">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 active:scale-90">
          <span className="material-symbols-outlined text-primary">arrow_back_ios_new</span>
        </button>
        <h1 className="text-lg font-bold text-slate-800 dark:text-white">Mi Carrito ({totalItems})</h1>
        <div className="w-10"></div>
      </header>

      <main className="p-4 space-y-4">
        {cart.length > 0 ? (
          <>
            {shippingCost > 0 && diffForFreeShipping > 0 && (
              <div className="bg-primary/5 p-4 rounded-3xl border border-primary/20 flex items-center gap-3 animate-pulse">
                <span className="material-symbols-outlined text-primary">local_shipping</span>
                <p className="text-[10px] font-black text-primary uppercase leading-tight">
                  ¡Te faltan <span className="text-sm">${diffForFreeShipping.toLocaleString()}</span> para <span className="underline">Envío Gratis</span>!
                </p>
              </div>
            )}

            <div className="space-y-3">
              {cart.map((item) => (
                <div key={item.id} className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex gap-4">
                  <div className="w-20 h-20 bg-slate-50 dark:bg-slate-700 rounded-xl flex items-center justify-center p-2">
                    <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <h3 className="text-sm font-bold text-slate-800 dark:text-white line-clamp-1">{item.name}</h3>
                      <button onClick={() => removeFromCart(item.id)} className="text-slate-400">
                        <span className="material-symbols-outlined text-lg">close</span>
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-primary font-bold">${(item.offerPrice || item.price).toLocaleString()}</span>
                      <div className="flex items-center bg-slate-100 dark:bg-slate-700 rounded-lg px-2 py-1 gap-3">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-primary font-bold">-</button>
                        <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-primary font-bold">+</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {isWholesale && (
              <div className="bg-accent/10 border border-accent/20 p-4 rounded-3xl flex items-center gap-3">
                <span className="material-symbols-outlined text-accent">workspace_premium</span>
                <p className="text-[10px] font-black uppercase text-accent leading-tight">
                  ¡Beneficio Mayorista Aplicado! <br/>
                  <span className="text-xs">Ahorraste {config.wholesaleDiscount}% en tu total.</span>
                </p>
              </div>
            )}

            <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 mt-2 space-y-4">
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>Subtotal</span>
                <span>${subtotalPrice.toLocaleString()}</span>
              </div>
              {isWholesale && (
                <div className="flex justify-between text-accent font-bold">
                  <span>Descuento Mayorista ({config.wholesaleDiscount}%)</span>
                  <span>-${(subtotalPrice - (totalPrice - shippingCost)).toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>Envío</span>
                {shippingCost === 0 ? (
                  <span className="text-green-600 font-black uppercase tracking-widest text-xs">GRATIS</span>
                ) : (
                  <span className="font-bold text-slate-800 dark:text-white">${shippingCost.toLocaleString()}</span>
                )}
              </div>
              <div className="border-t dark:border-slate-700 pt-4 flex justify-between items-center">
                <span className="text-lg font-bold">Total</span>
                <span className="text-2xl font-black text-primary">${totalPrice.toLocaleString()}</span>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-24 flex flex-col items-center">
            <div className="w-24 h-24 bg-primary/5 rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary text-5xl">shopping_cart_off</span>
            </div>
            <h2 className="text-xl font-bold mb-2">Tu carrito está vacío</h2>
            <button 
              onClick={() => navigate('/home')}
              className="bg-primary text-white font-bold px-8 py-4 rounded-2xl shadow-lg active:scale-95 transition-all mt-4"
            >
              Ir de compras
            </button>
          </div>
        )}
      </main>

      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 p-6 border-t dark:border-slate-800 pb-10">
          <button 
            onClick={() => navigate('/checkout')}
            className="w-full bg-primary text-white font-black py-5 rounded-2xl shadow-xl active:scale-95 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-xs"
          >
            Continuar al Pago
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default CartPage;
