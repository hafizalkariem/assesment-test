import React from 'react';
import { ArrowDown } from 'lucide-react';
import type { Province, Regency, District } from '../types';
import RegionDisplay from './RegionDisplay';
import WelcomeState from './WelcomeState';
import InfoAlert from './InfoAlert';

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

export default MainContent;
