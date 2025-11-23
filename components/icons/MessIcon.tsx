
import React from 'react';

const MessIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0c-.454-.303-.977-.454-1.5-.454V4.5a2.25 2.25 0 012.25-2.25h10.5a2.25 2.25 0 012.25 2.25v11.046zM4.5 18.75a2.25 2.25 0 002.25 2.25h10.5a2.25 2.25 0 002.25-2.25V15.546" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5h2m-2 3h2m-2 3h2" />
  </svg>
);

export default MessIcon;
