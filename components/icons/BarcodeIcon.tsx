import React from 'react';

const BarcodeIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.5v15m3.75-15v15m3.75-15v15m3.75-15v15m3.75-15v15M3 8.25h18" />
    </svg>
);

export default BarcodeIcon;