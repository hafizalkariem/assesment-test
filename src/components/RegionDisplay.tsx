import React from 'react';

const RegionDisplay: React.FC<{ label: string; name: string }> = ({ label, name }) => (
    <div className="text-center group transition-all duration-500">
        <span className="text-[11px] font-bold text-primary-500 uppercase tracking-widest mb-2 block">{label}</span>
        <h2 className="text-5xl md:text-6xl font-black text-slate-900 drop-shadow-sm group-hover:scale-105 transition-transform duration-500">
            {name}
        </h2>
    </div>
);

export default RegionDisplay;
