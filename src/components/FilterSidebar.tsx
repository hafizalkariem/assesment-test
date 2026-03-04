import { Map, Building2, MapPin } from 'lucide-react';
import type { RegionsData } from '../types';
import RegionSelect from './RegionSelect';
import ResetButton from './ResetButton';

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

export default FilterSidebar;
