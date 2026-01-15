
import React from 'react';
import { useNavigate } from 'react-router-dom';
import TopStatusBar from '../components/TopStatusBar';

const PaymentMethodsPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen pb-24">
      <TopStatusBar />
      <header className="px-4 py-2 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 sticky top-12 z-[40] bg-white dark:bg-zinc-900">
        <button onClick={() => navigate(-1)} className="p-2 active:scale-90 transition-transform">
          <span className="material-icons-outlined text-primary">arrow_back_ios_new</span>
        </button>
        <h1 className="text-lg font-bold">Métodos de Pago</h1>
        <div className="w-10"></div>
      </header>
      
      <main className="p-4 space-y-6">
        <div className="space-y-3">
          <div className="bg-white dark:bg-zinc-800 p-4 rounded-2xl border dark:border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-8 bg-slate-50 rounded flex items-center justify-center overflow-hidden">
                <img className="h-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuABzdl7X5bteg3CCDyPuDGV6ucOSq0Q9-L2Q_V7gpdyC10yKwvtcuK7soewE-Rt9sh0Qy4bgnNWktsn9q_QvMzw7XSfAaZLF3_q6J0AyuDqcG_4xCy6xKXN6oexGWbppx1pDi_ycODcvVyJv8mhMXfNyeb9a-eulQrtoj1HoEk6Skn9gdkKTetzY-h6BZvM9kt1TUzYMQJs6XR5Ogtu-Y09_dsyzkq9p-48otlfpN3obCfcWlzEcw-mFRg_XZyFcgwJHOKNnYNdr5bJ" alt="Visa" />
              </div>
              <div>
                <p className="font-semibold">Visa Débito</p>
                <p className="text-sm text-slate-500">•••• 4242</p>
              </div>
            </div>
            <span className="px-2 py-1 text-[10px] font-bold bg-primary/10 text-primary rounded-full uppercase">PRINCIPAL</span>
          </div>
        </div>
        
        <button className="w-full bg-slate-50 dark:bg-zinc-800 border-2 border-dashed border-slate-200 dark:border-slate-700 p-4 rounded-2xl flex items-center justify-center gap-2 text-primary font-bold active:bg-slate-100">
          <span className="material-icons-outlined">add_circle_outline</span> Agregar nuevo método
        </button>
      </main>
    </div>
  );
};

export default PaymentMethodsPage;
