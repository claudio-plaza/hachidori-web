
import React from 'react';
import { useNavigate } from 'react-router-dom';

const EntryPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-primary flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-5%] left-[-5%] w-80 h-80 bg-secondary/10 rounded-full blur-3xl"></div>

      <div className="z-10 w-full max-w-sm flex flex-col items-center text-center">
        <div className="mb-8 p-4 bg-white/10 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border border-white/20">
          <img 
            alt="Hachidori Logo" 
            className="h-24 w-24 object-contain" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUKsFGmykzuRQb6CWTzUAOlh-bc1Bs5HgZ10We0YHlovg-cGPYo3PiLKlrY1WGbngCWAuNg-Kt38AaZ29Kx4buQNhaO6gSYwhG98-A_05l3cL6KxWT-EGj0jOkz6dXexLOfsYPv-A7qH5yThuqI2eo5Y1pnOpjOfepjSsR2CqlZUbnkK126B7L0uy_G0lhiFDZrNRjJ9niOeCW2mpePNDR3qi6t_W46MEpHBFtFl0gbN2am4eV1ThJYMynAv1Q9P0TbbJp3Eoxyb4R"
          />
        </div>

        <h1 className="logo-font text-secondary text-4xl font-black mb-2 tracking-tighter">HACHIDORI</h1>
        <p className="text-secondary/70 text-sm font-medium uppercase tracking-[0.3em] mb-12">Importados Premium</p>

        <div className="w-full space-y-4">
          <button 
            onClick={() => navigate('/home')}
            className="w-full bg-secondary text-primary font-black py-5 rounded-[2rem] shadow-xl active:scale-95 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-sm"
          >
            <span className="material-symbols-outlined">shopping_bag</span>
            Soy Cliente
          </button>

          <button 
            onClick={() => navigate('/admin/login')}
            className="w-full bg-primary border-2 border-secondary/30 text-secondary font-black py-5 rounded-[2rem] active:scale-95 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-sm hover:bg-white/5"
          >
            <span className="material-symbols-outlined">admin_panel_settings</span>
            Administración
          </button>
        </div>

        <p className="mt-12 text-secondary/40 text-[10px] font-bold uppercase tracking-widest">
          © 2024 Hachidori Importados
        </p>
      </div>
    </div>
  );
};

export default EntryPage;
