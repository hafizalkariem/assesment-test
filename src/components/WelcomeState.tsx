import React from 'react';

const WelcomeState: React.FC = () => (
    <div className="flex flex-col items-center justify-center text-center space-y-6 pt-20 animate-in fade-in zoom-in duration-1000">
        <div className="w-24 h-24 bg-primary-50 rounded-full flex items-center justify-center shadow-inner">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-primary-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                <path d="M2 12h20" />
            </svg>
        </div>
        <div className="space-y-2">
            <h2 className="text-3xl font-extrabold text-slate-800">Selamat Datang</h2>
            <p className="text-slate-500 max-w-sm mx-auto">
                Silakan pilih wilayah pada menu filter di sebelah kiri untuk melihat informasi lebih lanjut.
            </p>
        </div>
    </div>
);

export default WelcomeState;
