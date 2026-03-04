import React from 'react';

const InfoAlert: React.FC<{ message: string }> = ({ message }) => (
    <div className="pt-10 flex flex-col items-center">
        <div className="p-4 bg-amber-50 rounded-xl border border-amber-100 flex items-center gap-3 text-amber-700 text-sm shadow-sm ring-1 ring-amber-200/50">
            <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            {message}
        </div>
    </div>
);

export default InfoAlert;
