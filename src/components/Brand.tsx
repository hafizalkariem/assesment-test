import React from 'react';

const Brand: React.FC = () => (
    <div className="p-8 pb-4 flex items-center space-x-3">
        <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center shadow-sm overflow-hidden border border-primary-100">
            <img src="/globe.png" alt="Globe" className="w-6 h-6 object-contain" />
        </div>
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">
            Frontend Assessment
        </h1>
    </div>
);

export default Brand;
