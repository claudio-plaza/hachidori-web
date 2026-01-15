
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface Props {
  onLogout?: () => void;
}

const LogoutConfirmPage: React.FC<Props> = ({ onLogout }) => {
  const navigate = useNavigate();
  
  const handleLogout = () => {
    localStorage.removeItem('isAdminAuth');
    if (onLogout) onLogout();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background-light dark:bg-background-dark">
      <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl p-8 text-center border dark:border-slate-800">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-50 dark:bg-red-950/30 mb-8">
          <span className="material-symbols-outlined text-red-500 text-4xl">logout</span>
        </div>
        <h1 className="text-2xl font-bold mb-3 dark:text-white">¿Cerrar sesión?</h1>
        <p className="text-slate-500 mb-10 px-4">Estás a punto de salir de <span className="font-semibold text-primary">Hachidori</span>. ¿Seguro que deseas continuar?</p>
        <div className="space-y-4">
          <button 
            onClick={handleLogout} 
            className="w-full py-4 rounded-2xl font-semibold text-red-500 bg-red-50 dark:bg-red-950/30 active:scale-95 transition-transform"
          >
            Cerrar Sesión
          </button>
          <button 
            onClick={() => navigate(-1)} 
            className="w-full py-4 rounded-2xl font-semibold text-white bg-primary active:scale-95 transition-transform"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoutConfirmPage;
