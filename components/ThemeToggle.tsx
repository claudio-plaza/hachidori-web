
import React from 'react';

interface Props {
  isDark: boolean;
  onToggle: () => void;
}

const ThemeToggle: React.FC<Props> = ({ isDark, onToggle }) => {
  return (
    <button 
      className="fixed top-[52px] right-36 z-[70] w-10 h-10 bg-white/10 backdrop-blur-md text-secondary rounded-xl flex items-center justify-center border border-white/5 active:scale-90 transition-all hover:bg-white/20" 
      onClick={onToggle}
      aria-label="Cambiar tema"
    >
      <span className="material-symbols-outlined text-[22px]">
        {isDark ? 'light_mode' : 'dark_mode'}
      </span>
    </button>
  );
};

export default ThemeToggle;
