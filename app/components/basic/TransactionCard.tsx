import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import Link from 'next/link';
import { useState } from 'react';
import { getPropertyTypeColor } from '@/lib/map-mockup-data';
import { PropertyData } from '@/lib/map-types';

interface TransactionCardProps {
    type: PropertyData['type'];
    imgUrl: string;
    date: string;
    object: string;
    desc: string;
    doesLike?: boolean;
    href?: string;
}

const TransactionCard = ({ type, imgUrl, date, object, desc, href }: TransactionCardProps) => {
    const [showObjectTooltip, setShowObjectTooltip] = useState(false);
    const [showDescTooltip, setShowDescTooltip] = useState(false);

    return (
        <Link href={href || '#'} className="block h-full">
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-lg hover:cursor-pointer h-full flex flex-col">
                <div
                    className="h-48 relative bg-cover bg-center flex-shrink-0"
                    style={{ backgroundImage: `url('${imgUrl}')` }}
                >
                    <div className="absolute bg-gray-200 top-4 right-4 text-white px-1 py-1 rounded-full text-xs font-medium">
                        <FavoriteBorderIcon className='text-[#9CA3AF]' />
                    </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                    <div className='flex justify-between mb-3'>
                        <div
                            className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-white"
                            style={{ backgroundColor: getPropertyTypeColor(type) }}
                        >
                            {/* Building icon */}
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                            </svg>
                            {type}
                        </div>
                        <h4 className="font-semibold text-sm text-[#6B7280]"><span>{date}</span></h4>
                    </div>
                    {/* Description with tooltip */}
                    <div className="relative mb-4 flex-1">
                        <p
                            className="font-semibold text-lg text-[#111827] truncate cursor-help"
                            onMouseEnter={() => setShowDescTooltip(true)}
                            onMouseLeave={() => setShowDescTooltip(false)}
                        >
                            <span>{desc}</span>
                        </p>
                        {showDescTooltip && (
                            <div className="absolute bottom-full left-0 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg shadow-lg z-50 max-w-xs">
                                {desc}
                                <div className="absolute top-full left-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                            </div>
                        )}
                    </div>

                    {/* Object title with tooltip */}
                    <div className="relative mb-3">
                        <h4
                            className="text-sm text-[#4B5563] truncate cursor-help"
                            onMouseEnter={() => setShowObjectTooltip(true)}
                            onMouseLeave={() => setShowObjectTooltip(false)}
                        >
                            <span>{object}</span>
                        </h4>
                        {showObjectTooltip && (
                            <div className="absolute bottom-full left-0 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg shadow-lg z-50 max-w-xs">
                                {object}
                                <div className="absolute top-full left-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                            </div>
                        )}
                    </div>



                    <div className="mt-auto">
                        <button className="w-full text-start text-[#2563EB] hover:underline hover:cursor-pointer font-medium text-sm">
                            <RemoveRedEyeIcon /> View Details →
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    )
}


export default TransactionCard;