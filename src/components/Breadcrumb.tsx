import React from 'react';
import { ChevronRight } from 'lucide-react';

const Breadcrumb: React.FC<{
    provinceName?: string;
    regencyName?: string;
    districtName?: string;
}> = ({ provinceName, regencyName, districtName }) => {
    const isLast = (item: 'p' | 'r' | 'd') => {
        if (item === 'd') return !!districtName;
        if (item === 'r') return !!regencyName && !districtName;
        if (item === 'p') return !!provinceName && !regencyName && !districtName;
        return false;
    };

    const activeStyle = "text-primary-600 font-bold";
    const inactiveStyle = "text-slate-400";

    return (
        <nav className="breadcrumb text-sm font-medium text-slate-400 flex items-center space-x-4">
            <span className="hover:text-primary-600 cursor-pointer transition-colors duration-200">Indonesia</span>

            {provinceName && (
                <>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                    <span className={isLast('p') ? activeStyle : inactiveStyle}>{provinceName}</span>
                </>
            )}

            {regencyName && (
                <>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                    <span className={isLast('r') ? activeStyle : inactiveStyle}>{regencyName}</span>
                </>
            )}

            {districtName && (
                <>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                    <span className={activeStyle}>
                        {districtName}
                    </span>
                </>
            )}
        </nav>
    );
};

export default Breadcrumb;
