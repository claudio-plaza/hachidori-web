
import React from 'react';
import { useNavigate } from 'react-router-dom';
import TopStatusBar from '../components/TopStatusBar';

const NotificationsPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen pb-24">
      <TopStatusBar />
      <header className="px-6 py-4 flex items-center bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-b dark:border-slate-800 sticky top-11 z-[40]">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 active:scale-90 transition-transform">
          <span className="material-icons-round text-primary">arrow_back_ios_new</span>
        </button>
        <h1 className="text-xl font-bold ml-2">Notificaciones</h1>
        <button className="ml-auto text-sm font-medium text-primary active:scale-95">Limpiar</button>
      </header>
      
      <main className="space-y-1 py-4">
        {[1, 2].map((n) => (
          <div key={n} className="px-4 py-3 flex items-start space-x-4 bg-emerald-50/50 dark:bg-primary/10 relative border-b dark:border-slate-800/50">
            <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white dark:bg-zinc-800 shadow-sm flex items-center justify-center">
              <span className="material-icons-round text-primary">
                {n === 1 ? 'local_shipping' : 'shopping_bag'}
              </span>
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-sm">
                  {n === 1 ? '¡Tu pedido está en camino!' : 'Confirmación de compra'}
                </h3>
                <span className="text-[11px] text-gray-400">{n === 1 ? 'Ahora' : 'Ayer'}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {n === 1 
                  ? 'Tu pedido #HA-9402 llegará pronto. ¡Prepárate!' 
                  : 'Hemos recibido tu pedido correctamente. Gracias por confiar en Hachidori.'}
              </p>
            </div>
            {n === 1 && <div className="absolute right-4 top-1/2 -translate-y-1/2 w-2 h-2 bg-red-500 rounded-full"></div>}
          </div>
        ))}
      </main>
    </div>
  );
};

export default NotificationsPage;
