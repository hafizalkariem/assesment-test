import React from 'react';

interface RegionSelectProps {
    label: string;
    icon: React.ReactNode;
    name: string;
    value: string | number;
    options: { id: number; name: string }[];
    placeholder: string;
    disabled?: boolean;
    onChange: (value: string) => void;
}

const RegionSelect: React.FC<RegionSelectProps> = ({
    label, icon, name, value, options, placeholder, disabled, onChange
}) => (
    <div className={`space-y-3 transition-opacity duration-300 ${disabled ? 'opacity-40 cursor-not-allowed' : 'opacity-100'}`}>
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
            {label}
        </span>
        <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none group-focus-within:text-primary-500 transition-colors duration-200">
                {icon}
            </div>
            <select
                name={name}
                disabled={disabled}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full h-16 pl-12 pr-10 bg-white border border-slate-300 rounded-2xl text-slate-800 font-semibold focus:ring-4 focus:ring-primary-50 focus:border-primary-500 outline-none transition-all duration-200 appearance-none shadow-sm cursor-pointer disabled:cursor-not-allowed"
            >
                <option value="">{placeholder}</option>
                {options.map(opt => (
                    <option key={opt.id} value={opt.id}>{opt.name}</option>
                ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
            </div>
        </div>
    </div>
);

export default RegionSelect;
