
import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

interface Props {
  onSignup: () => void;
}

const SignupPage: React.FC<Props> = ({ onSignup }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    address: '',
    city: '',
    zip: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    
    setIsLoading(true);
    
    // Simulating a small delay to ensure React cycles finish cleanly
    setTimeout(() => {
      onSignup(); // This updates App state through callback
      const redirect = searchParams.get('redirect') || '/home';
      navigate(redirect, { replace: true });
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-background-dark flex flex-col items-center justify-center p-6 py-12">
      <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl p-8 border border-slate-100 dark:border-slate-800 animate-in fade-in zoom-in duration-300">
        <div className="mb-8 text-center">
           <div className="logo-font text-primary text-3xl font-black mb-1">REGISTRO</div>
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Crea tu cuenta Hachidori</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nombre Completo</label>
            <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} type="text" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-3.5 px-5 text-sm font-bold focus:ring-2 focus:ring-primary" placeholder="Juan Perez" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email</label>
            <input required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} type="email" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-3.5 px-5 text-sm font-bold focus:ring-2 focus:ring-primary" placeholder="juan@email.com" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Teléfono</label>
            <input required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} type="tel" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-3.5 px-5 text-sm font-bold focus:ring-2 focus:ring-primary" placeholder="+54 11 1234 5678" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Dirección</label>
            <input required value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} type="text" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-3.5 px-5 text-sm font-bold focus:ring-2 focus:ring-primary" placeholder="Calle Falsa 123" />
          </div>
          <div className="grid grid-cols-2 gap-3">
             <div className="space-y-1">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Ciudad</label>
               <input required value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} type="text" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-3.5 px-5 text-sm font-bold focus:ring-2 focus:ring-primary" placeholder="CABA" />
             </div>
             <div className="space-y-1">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">CP</label>
               <input required value={formData.zip} onChange={e => setFormData({...formData, zip: e.target.value})} type="text" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-3.5 px-5 text-sm font-bold focus:ring-2 focus:ring-primary" placeholder="1001" />
             </div>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Contraseña</label>
            <input required value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} type="password" minLength={6} className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-3.5 px-5 text-sm font-bold focus:ring-2 focus:ring-primary" placeholder="••••••••" />
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-primary text-white font-black py-5 rounded-[2rem] shadow-xl uppercase tracking-widest text-[10px] mt-4 flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            {isLoading ? 'Registrando...' : 'Crear Cuenta y Continuar'}
          </button>
        </form>

        <p className="mt-8 text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
           ¿Ya tienes cuenta? <span onClick={() => navigate('/login')} className="text-primary cursor-pointer hover:underline">Inicia sesión</span>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
