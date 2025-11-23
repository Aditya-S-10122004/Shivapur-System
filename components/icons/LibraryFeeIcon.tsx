import React from 'react';

const LibraryFeeIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" fill="#BFDBFE" className="text-blue-200"></path>
        <path d="M6.5 2H20v15H6.5A2.5 2.5 0 0 1 4 14.5v-11A2.5 2.5 0 0 1 6.5 2z" fill="#93C5FD" className="text-blue-300"></path>
        <path d="M12 13V7" stroke="#60A5FA" className="text-blue-400"></path>
        <path d="m15 10-3 3-3-3" stroke="#60A5FA" className="text-blue-400"></path>
    </svg>
);

export default LibraryFeeIcon;
