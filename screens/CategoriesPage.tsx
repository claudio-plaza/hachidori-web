
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../constants';

const CategoriesPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="pb-28 bg-slate-50 dark:bg-background-dark min-h-screen">
      <header className="bg-primary sticky top-0 z-[50] px-4 pt-4 pb-6 shadow-lg rounded-b-[32px]">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2 rounded-xl backdrop-blur-md">
              <img alt="Logo" className="h-8 w-8 object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUKsFGmykzuRQb6CWTzUAOlh-bc1Bs5HgZ10We0YHlovg-cGPYo3PiLKlrY1WGbngCWAuNg-Kt38AaZ29Kx4buQNhaO6gSYwhG98-A_05l3cL6KxWT-EGj0jOkz6dXexLOfsYPv-A7qH5yThuqI2eo5Y1pnOpjOfepjSsR2CqlZUbnkK126B7L0uy_G0lhiFDZrNRjJ9niOeCW2mpePNDR3qi6t_W46MEpHBFtFl0gbN2am4eV1ThJYMynAv1Q9P0TbbJp3Eoxyb4R"/>
            </div>
            <h1 className="logo-font text-secondary font-bold text-xl uppercase tracking-widest">Colecciones</h1>
          </div>
        </div>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary">search</span>
          <input 
            className="w-full bg-secondary border-none rounded-2xl py-3 pl-12 pr-4 text-sm focus:ring-2 focus:ring-white placeholder:text-primary/60 font-semibold" 
            placeholder="¿Qué categoría buscas?" 
            type="text"
          />
        </div>
      </header>

      <main className="p-6">
        <div className="grid grid-cols-2 gap-4">
          {CATEGORIES.map((cat) => (
            <button 
              key={cat.id} 
              onClick={() => navigate(`/category/${cat.slug}`)}
              className="flex flex-col items-center justify-center bg-white dark:bg-slate-800 p-8 rounded-[2.5rem] shadow-sm border border-slate-100 dark:border-slate-700 active:scale-95 active:shadow-inner transition-all group"
            >
              <div className="w-20 h-20 bg-primary/5 dark:bg-primary/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                <span className="material-symbols-outlined text-primary group-hover:text-white text-4xl transition-colors">{cat.icon}</span>
              </div>
              <span className="font-bold text-slate-800 dark:text-white text-sm uppercase tracking-wider">{cat.name}</span>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
};

export default CategoriesPage;
