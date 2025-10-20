

import BusinessIcon from '@mui/icons-material/Business';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';

interface LatestTransactionCardProps {
    id: string;
    type: string;
    tseId: string;
    marketCap: string;
    object: string;
    date: string;
    company: string;
    location: string;
    txYield?: string;
    cap_rate?: string;
    priceJPY: string;
    occupancy?: string;
}

const REITCard = ({ id, type, tseId, marketCap, company, date }: LatestTransactionCardProps) => {   
    const handleViewDetails = () => {
        window.location.href = `/reit-overview/${id}`;
    };
    return (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-lg h-full flex flex-col">
            <div className="h-48 bg-black relative flex-shrink-0">
                <div className="absolute bottom-4 left-4 bg-gray-700 border border-gray-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                    {type}
                </div>
                <div className="absolute bottom-4 right-4 text-white px-3 py-1 rounded-full text-xs font-medium">
                    {date}
                </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
                <h4 className="font-semibold text-xl mb-3 text-black truncate flex items-center gap-2">
                    <BusinessIcon className="text-sm text-[#1D4ED8]" /> 
                    <span>{company}</span>
                </h4>
                <h4 className="font-semibold text-lg mb-3 text-[#9CA3AF] flex items-center gap-2">
                    <span className="truncate"># {tseId}</span>
                </h4>
                <h4 className="font-semibold text-lg mb-3 text-[#9CA3AF] flex items-start gap-2">
                    $
                    <span className="truncate">{marketCap}</span>
                </h4>
                {/* <h4 className="font-semibold text-lg mb-3 text-[#2563EB]"> <span>{priceJPY}</span></h4> */}
                <div className="mt-auto">
                    <button 
                        onClick={handleViewDetails}
                        className="w-full text-start text-[#2563EB] hover:underline hover:cursor-pointer font-medium text-sm flex items-center gap-2"
                    >
                        <RemoveRedEyeIcon className="text-sm" /> View Details →
                    </button>
                </div>
            </div>
        </div>
    )
}

export default REITCard;