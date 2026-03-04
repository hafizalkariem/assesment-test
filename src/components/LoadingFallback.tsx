import React from 'react';

const LoadingFallback: React.FC = () => (
    <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center space-y-4">
            <div className="w-16 h-16 border-4 border-primary-100 border-t-primary-600 rounded-full animate-spin shadow-inner"></div>
            <p className="text-slate-500 font-medium animate-pulse tracking-wide">Memuat data wilayah...</p>
        </div>
    </div>
);

export default LoadingFallback;
