
import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';

interface Props {
  onLogin: () => void;
}

const LoginPage: React.FC<Props> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate auth
    if (email && password.length >= 6) {
      localStorage.setItem('isCustomerAuth', 'true');
      onLogin();
      const redirect = searchParams.get('redirect') || '/home';
      navigate(redirect);
    } else {
      setError('Por favor, ingresa credenciales válidas (mínimo 6 caracteres)');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-background-dark flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-5xl shadow-2xl p-10 border border-slate-100 dark:border-slate-800">
        <div className="mb-10 text-center">
           <div className="logo-font text-primary text-3xl font-black mb-1">HACHIDORI</div>
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Inicia Sesión para Comprar</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-5 text-sm font-bold" 
              placeholder="tu@email.com" 
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Contraseña</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-5 text-sm font-bold" 
              placeholder="••••••••" 
            />
          </div>

          {error && <p className="text-red-500 text-[10px] font-bold text-center">{error}</p>}

          <button 
            type="submit"
            className="w-full bg-primary text-white font-black py-5 rounded-2xl shadow-xl uppercase tracking-widest text-xs active:scale-95 transition-all"
          >
            Entrar
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-slate-400 text-xs font-bold">¿No tienes cuenta?</p>
          <Link to={`/signup${searchParams.toString() ? '?' + searchParams.toString() : ''}`} className="text-primary text-xs font-black uppercase tracking-widest mt-2 inline-block">
            Crea una cuenta aquí
          </Link>
        </div>

        <button onClick={() => navigate('/')} className="mt-8 w-full text-slate-300 text-[10px] font-bold uppercase hover:text-primary">Volver al inicio</button>
      </div>
    </div>
  );
};

export default LoginPage;
