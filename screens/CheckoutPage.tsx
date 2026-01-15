
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { PAYMENT_CONFIG } from '../constants';

type PaymentMethod = 'mercadopago' | 'card';

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { cart, totalPrice, clearCart } = useCart();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('mercadopago');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleProcessPayment = async () => {
    setIsProcessing(true);
    
    setTimeout(() => {
      setIsProcessing(false);
      alert('¡Pago procesado con éxito! Gracias por tu compra en Hachidori.');
      clearCart();
      navigate('/');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-background-dark pb-10">
      <header className="bg-white dark:bg-slate-900 px-4 py-4 sticky top-0 z-[50] flex items-center justify-between border-b dark:border-slate-800">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 active:scale-90">
          <span className="material-symbols-outlined text-primary">arrow_back_ios_new</span>
        </button>
        <h1 className="text-lg font-bold text-slate-800 dark:text-white">Finalizar Compra</h1>
        <div className="w-10"></div>
      </header>

      <main className="p-6 space-y-6">
        <section className="bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
          <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Resumen de Orden</h2>
          <div className="space-y-2 mb-4">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-300">{item.name} x{item.quantity}</span>
                <span className="font-bold">${(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="border-t dark:border-slate-700 pt-3 flex justify-between items-center">
            <span className="text-lg font-bold">Total a pagar</span>
            <span className="text-xl font-black text-primary">${totalPrice.toLocaleString()}</span>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Método de Pago</h2>
          
          <button 
            onClick={() => setSelectedMethod('mercadopago')}
            className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
              selectedMethod === 'mercadopago' 
              ? 'border-primary bg-primary/5 shadow-md' 
              : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#009EE3] rounded-xl flex items-center justify-center">
                <img 
                  src="https://http2.mlstatic.com/frontend-assets/ml-web-navigation/ui-navigation/5.21.22/mercadopago/logo__small.png" 
                  alt="Mercado Pago"
                  className="h-4 brightness-0 invert"
                />
              </div>
              <div className="text-left">
                <p className="font-bold text-slate-800 dark:text-white leading-none">Mercado Pago</p>
                <p className="text-[10px] text-slate-500 mt-1 uppercase font-bold">Crédito, Débito, Efectivo</p>
              </div>
            </div>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
              selectedMethod === 'mercadopago' ? 'border-primary' : 'border-slate-300'
            }`}>
              {selectedMethod === 'mercadopago' && <div className="w-3 h-3 bg-primary rounded-full" />}
            </div>
          </button>

          <button 
            onClick={() => setSelectedMethod('card')}
            className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
              selectedMethod === 'card' 
              ? 'border-primary bg-primary/5 shadow-md' 
              : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-100 dark:bg-slate-700 rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-3xl">credit_card</span>
              </div>
              <div className="text-left">
                <p className="font-bold text-slate-800 dark:text-white leading-none">Tarjeta de Crédito o Débito</p>
                <p className="text-[10px] text-slate-500 mt-1 uppercase font-bold">Visa, Mastercard, Amex</p>
              </div>
            </div>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
              selectedMethod === 'card' ? 'border-primary' : 'border-slate-300'
            }`}>
              {selectedMethod === 'card' && <div className="w-3 h-3 bg-primary rounded-full" />}
            </div>
          </button>
        </section>

        {selectedMethod === 'card' && (
          <section className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-100 dark:border-slate-700 space-y-4 animate-in fade-in slide-in-from-top-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Número de Tarjeta</label>
              <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Expiración</label>
                <input type="text" placeholder="MM/YY" className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">CVV</label>
                <input type="text" placeholder="123" className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary" />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Nombre en la Tarjeta</label>
              <input type="text" placeholder="JUAN PEREZ" className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary" />
            </div>
          </section>
        )}

        <p className="text-[10px] text-slate-400 text-center px-4 leading-relaxed">
          Al confirmar tu pago, aceptas nuestros términos y condiciones de compra internacional y políticas de privacidad.
        </p>

        <button 
          onClick={handleProcessPayment}
          disabled={isProcessing}
          className={`w-full py-5 rounded-[2rem] font-black uppercase tracking-widest text-sm shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-3 ${
            isProcessing 
            ? 'bg-slate-400 text-white cursor-not-allowed' 
            : 'bg-primary text-white'
          }`}
        >
          {isProcessing ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Procesando...
            </>
          ) : (
            <>
              Confirmar y Pagar
              <span className="material-symbols-outlined">verified_user</span>
            </>
          )}
        </button>
      </main>
    </div>
  );
};

export default CheckoutPage;
