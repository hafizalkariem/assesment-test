import React from 'react';
import {
    createBrowserRouter,
    RouterProvider,
    useLoaderData,
    useSearchParams
} from 'react-router-dom';
import {
    Map,
    Building2,
    MapPin,
    ChevronRight,
    FilterX,
    ArrowDown
} from 'lucide-react';

/**
 * TYPES
 */
export interface Province {
    id: number;
    name: string;
}

export interface Regency {
    id: number;
    name: string;
    province_id: number;
}

export interface District {
    id: number;
    name: string;
    regency_id: number;
}

export interface RegionsData {
    provinces: Province[];
    regencies: Regency[];
    districts: District[];
}

/**
 * CONSTANTS & DATA LOADER
 */
const regionsLoader = async (): Promise<RegionsData> => {
    const response = await fetch('/data/indonesia_regions.json');
    if (!response.ok) {
        throw new Error('Gagal memuat data wilayah');
    }
    return response.json();
};

/**
 * SUB-COMPONENTS
 */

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

const ResetButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
    <button
        onClick={onClick}
        className="group relative w-full h-16 flex items-center justify-center gap-3 bg-primary-50/50 border-2 border-primary-600 text-primary-600 font-bold rounded-2xl active:scale-95 transition-all duration-300 hover:bg-primary-100/50 shadow-sm"
    >
        <FilterX size={20} className="transition-transform duration-300 group-hover:scale-110" />
        RESET
    </button>
);

const RegionDisplay: React.FC<{ label: string; name: string }> = ({ label, name }) => (
    <div className="text-center group transition-all duration-500">
        <span className="text-[11px] font-bold text-primary-500 uppercase tracking-widest mb-2 block">{label}</span>
        <h2 className="text-5xl md:text-6xl font-black text-slate-900 drop-shadow-sm group-hover:scale-105 transition-transform duration-500">
            {name}
        </h2>
    </div>
);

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

const InfoAlert: React.FC<{ message: string }> = ({ message }) => (
    <div className="pt-10 flex flex-col items-center">
        <div className="p-4 bg-amber-50 rounded-xl border border-amber-100 flex items-center gap-3 text-amber-700 text-sm shadow-sm ring-1 ring-amber-200/50">
            <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            {message}
        </div>
    </div>
);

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

const FilterSidebar: React.FC<{
    data: RegionsData;
    provinceId: number | null;
    regencyId: number | null;
    districtId: number | null;
    onFilterChange: (name: string, value: string) => void;
    onReset: () => void;
}> = ({ data, provinceId, regencyId, districtId, onFilterChange, onReset }) => {
    const filteredRegencies = provinceId ? data.regencies.filter((r) => r.province_id === provinceId) : [];
    const filteredDistricts = regencyId ? data.districts.filter((d) => d.regency_id === regencyId) : [];

    return (
        <div className="flex flex-col space-y-16 animate-in fade-in slide-in-from-left-4 duration-700 font-sans">
            <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-8">
                    FILTER WILAYAH
                </label>

                <div className="space-y-10">
                    <RegionSelect
                        label="PROVINSI"
                        icon={<Map size={20} />}
                        name="province"
                        value={provinceId || ''}
                        options={data.provinces}
                        placeholder="Pilih Provinsi"
                        onChange={(val: string) => onFilterChange('province', val)}
                    />

                    <RegionSelect
                        label="KOTA / KABUPATEN"
                        icon={<Building2 size={20} />}
                        name="regency"
                        value={regencyId || ''}
                        options={filteredRegencies}
                        placeholder="Pilih Kota / Kabupaten"
                        disabled={!provinceId}
                        onChange={(val: string) => onFilterChange('regency', val)}
                    />

                    <RegionSelect
                        label="KECAMATAN"
                        icon={<MapPin size={20} />}
                        name="district"
                        value={districtId || ''}
                        options={filteredDistricts}
                        placeholder="Pilih Kecamatan"
                        disabled={!regencyId}
                        onChange={(val: string) => onFilterChange('district', val)}
                    />
                </div>
            </div>

            <div className="pt-4 border-t border-slate-50">
                <ResetButton onClick={onReset} />
            </div>
        </div>
    );
};

const MainContent: React.FC<{
    province?: Province;
    regency?: Regency;
    district?: District;
}> = ({ province, regency, district }) => {
    return (
        <main className="flex-1 overflow-y-auto p-12 bg-gradient-to-br from-slate-50 to-white">
            <div className="max-w-4xl mx-auto space-y-12 animate-in slide-in-from-bottom-8 fade-in duration-700">
                {!province ? (
                    <WelcomeState />
                ) : (
                    <div className="space-y-16">
                        <RegionDisplay label="PROVINSI" name={province.name} />

                        {regency && (
                            <>
                                <div className="flex justify-center py-6 animate-bounce">
                                    <ArrowDown className="text-slate-200" />
                                </div>
                                <RegionDisplay label="KOTA / KABUPATEN" name={regency.name} />
                            </>
                        )}

                        {district && (
                            <>
                                <div className="flex justify-center py-6 animate-bounce">
                                    <ArrowDown className="text-slate-200" />
                                </div>
                                <RegionDisplay label="KECAMATAN" name={district.name} />
                            </>
                        )}

                        {!regency && <InfoAlert message="Pilih Kota/Kabupaten untuk detail selengkapnya" />}
                        {regency && !district && <InfoAlert message="Pilih Kecamatan untuk detail selengkapnya" />}
                    </div>
                )}
            </div>
        </main>
    );
};

const LoadingFallback: React.FC = () => (
    <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center space-y-4">
            <div className="w-16 h-16 border-4 border-primary-100 border-t-primary-600 rounded-full animate-spin shadow-inner"></div>
            <p className="text-slate-500 font-medium animate-pulse tracking-wide">Memuat data wilayah...</p>
        </div>
    </div>
);

/**
 * PAGE LAYOUT COMPONENT
 */
function ComboBoxContent() {
    const data = useLoaderData() as RegionsData;
    const [searchParams, setSearchParams] = useSearchParams();

    const provinceId = searchParams.get('province') ? parseInt(searchParams.get('province')!) : null;
    const regencyId = searchParams.get('regency') ? parseInt(searchParams.get('regency')!) : null;
    const districtId = searchParams.get('district') ? parseInt(searchParams.get('district')!) : null;

    const currentProvince = data.provinces.find(p => p.id === provinceId);
    const currentRegency = data.regencies.find(r => r.id === regencyId);
    const currentDistrict = data.districts.find(d => d.id === districtId);

    const handleFilterChange = (name: string, value: string) => {
        const newParams = new URLSearchParams(searchParams);
        if (value) {
            newParams.set(name, value);
            if (name === 'province') {
                newParams.delete('regency');
                newParams.delete('district');
            } else if (name === 'regency') {
                newParams.delete('district');
            }
        } else {
            newParams.delete(name);
            if (name === 'province') {
                newParams.delete('regency');
                newParams.delete('district');
            } else if (name === 'regency') {
                newParams.delete('district');
            }
        }
        setSearchParams(newParams);
    };

    const handleReset = () => setSearchParams({});

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
            {/* SIDEBAR */}
            <aside className="w-80 bg-white border-r border-slate-200 flex flex-col shadow-sm z-20">
                <Brand />
                <div className="flex-1 overflow-y-auto px-6 pb-4 pt-16">
                    <FilterSidebar
                        data={data}
                        provinceId={provinceId}
                        regencyId={regencyId}
                        districtId={districtId}
                        onFilterChange={handleFilterChange}
                        onReset={handleReset}
                    />
                </div>
                <div className="py-6 border-t border-slate-100 italic text-slate-400 text-xs text-center">
                    &copy; 2026 Ahmad Hapizhudin
                </div>
            </aside>

            {/* MAIN VIEW */}
            <div className="flex-1 flex flex-col relative overflow-hidden">
                <header className="h-24 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center px-10 sticky top-0 z-10 shadow-sm">
                    <Breadcrumb
                        provinceName={currentProvince?.name}
                        regencyName={currentRegency?.name}
                        districtName={currentDistrict?.name}
                    />
                </header>

                <MainContent
                    province={currentProvince}
                    regency={currentRegency}
                    district={currentDistrict}
                />
            </div>
        </div>
    );
}

/**
 * ROOT ROUTER & EXPORT
 */
const router = createBrowserRouter([
    {
        path: '/',
        element: <ComboBoxContent />,
        loader: regionsLoader,
        hydrateFallbackElement: <LoadingFallback />,
    },
]);

export default function ComboBox() {
    return <RouterProvider router={router} />;
}
