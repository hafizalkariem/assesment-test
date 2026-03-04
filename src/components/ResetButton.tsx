import { FilterX } from 'lucide-react';

const ResetButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
    <button
        onClick={onClick}
        className="group relative w-full h-16 flex items-center justify-center gap-3 bg-primary-50/50 border-2 border-primary-600 text-primary-600 font-bold rounded-2xl active:scale-95 transition-all duration-300 hover:bg-primary-100/50 shadow-sm"
    >
        <FilterX size={20} className="transition-transform duration-300 group-hover:scale-110" />
        RESET
    </button>
);

export default ResetButton;
