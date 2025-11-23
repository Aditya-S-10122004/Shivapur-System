
import React from 'react';

interface StatusIndicatorProps {
  active: boolean;
  text?: string;
  large?: boolean;
}

const StatusIndicator: React.FC<StatusIndicatorProps> = ({ active, text, large = false }) => {
  const activeText = text || (active ? 'Active' : 'Inactive');
  const sizeClasses = large ? 'text-xl px-4 py-2' : 'text-lg mt-2';
  const dotSizeClasses = large ? 'h-4 w-4' : 'h-3 w-3';

  return (
    <div className={`inline-flex items-center justify-center font-semibold ${sizeClasses} ${active ? 'text-green-400' : 'text-red-400'}`}>
      <span className={`mr-3 rounded-full ${dotSizeClasses} ${active ? 'bg-green-500' : 'bg-red-500'}`}></span>
      {activeText}
    </div>
  );
};

export default StatusIndicator;
