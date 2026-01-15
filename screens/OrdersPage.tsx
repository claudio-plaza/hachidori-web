
import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_ORDERS } from '../constants';

const OrdersPage: React.FC = () => (
  <div className="pb-24">
    <header className="bg-primary text-secondary pt-12 pb-6 px-6 rounded-b-[32px] shadow-lg sticky top-0 z-[50]">
      <div className="flex items-center justify-between mb-4">
        <Link to="/account" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md active:scale-90 transition-transform">
          <span className="material-icons-outlined">chevron_left</span>
        </Link>
        <h1 className="text-xl font-bold">Mis Pedidos</h1>
        <div className="w-10"></div>
      </div>
    </header>
    
    <main className="p-6 space-y-4">
      {MOCK_ORDERS.map((order) => (
        <div key={order.id} className="bg-white dark:bg-zinc-900 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-zinc-800">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">#{order.id}</span>
            <div className={`px-3 py-1 text-[10px] font-bold uppercase rounded-full ${
              order.status === 'En camino' ? 'bg-amber-50 text-amber-600' : 'bg-green-50 text-green-600'
            }`}>
              {order.status}
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-20 h-20 bg-slate-50 dark:bg-zinc-800 rounded-xl overflow-hidden shrink-0">
              <img className="w-full h-full object-cover" src={order.image} alt={order.productName} />
            </div>
            <div className="flex flex-col justify-between">
              <h3 className="font-semibold line-clamp-1">{order.productName}</h3>
              <div className="flex flex-col">
                <span className="text-xs text-slate-400">{order.date}</span>
                <span className="text-lg font-bold text-primary">${order.price.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </main>
  </div>
);

export default OrdersPage;
