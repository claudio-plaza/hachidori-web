
import React from 'react';

const TopStatusBar: React.FC = () => {
  return (
    <div className="h-11 bg-primary w-full sticky top-0 z-[60] flex items-center justify-between px-6 text-white text-xs font-semibold">
      <span>9:41</span>
      <div className="flex gap-1.5 items-center">
        <span className="material-symbols-outlined text-[16px]">signal_cellular_alt</span>
        <span className="material-symbols-outlined text-[16px]">wifi</span>
        <span className="material-symbols-outlined text-[16px]">battery_full</span>
      </div>
    </div>
  );
};

export default TopStatusBar;
