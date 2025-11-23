import React from 'react';

const WalletIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 12V8H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" fill="#A7F3D0" className="text-green-200"></path>
        <path d="M4 6v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V12H4z" fill="#34D399" className="text-green-400"></path>
        <path d="M16 16h2" stroke="#10B981" className="text-green-500"></path>
    </svg>
);

export default WalletIcon;
