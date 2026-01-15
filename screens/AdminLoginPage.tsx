
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface Props {
  onLogin: () => void;
}

const AdminLoginPage: React.FC<Props> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple demo validation
    if (email === 'admin@hachidori.com' && password === 'admin123') {
      localStorage.setItem('isAdminAuth', 'true');
      onLogin();
      navigate('/admin');
    } else {
      setError('Credenciales incorrectas. Prueba con admin@hachidori.com / admin123');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-background-dark flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl p-10 border border-slate-100 dark:border-slate-800">
        <div className="mb-8 text-center">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="material-symbols-outlined text-white text-3xl">admin_panel_settings</span>
          </div>
          <h2 className="text-2xl font-black text-slate-800 dark:text-white">Admin Access</h2>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Panel de Control</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Correo Electrónico</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@hachidori.com" 
              className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-5 text-sm focus:ring-2 focus:ring-primary font-medium" 
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Contraseña</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-5 text-sm focus:ring-2 focus:ring-primary font-medium" 
            />
          </div>

          {error && <p className="text-red-500 text-[10px] font-bold text-center px-2">{error}</p>}

          <button 
            type="submit"
            className="w-full bg-primary text-white font-black py-5 rounded-2xl shadow-xl active:scale-95 transition-all uppercase tracking-widest text-xs"
          >
            Ingresar al Panel
          </button>
        </form>

        <button 
          onClick={() => navigate('/')}
          className="w-full mt-6 text-slate-400 text-[10px] font-black uppercase tracking-widest hover:text-primary transition-colors"
        >
          Volver al Inicio
        </button>
      </div>
    </div>
  );
};

export default AdminLoginPage;
