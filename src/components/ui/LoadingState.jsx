import React from 'react';

const LoadingState = ({
  type = 'spinner', // 'spinner' | 'skeleton' | 'card'
  rows = 3,
  className = '',
}) => {
  if (type === 'spinner') {
    return (
      <div className={`flex flex-col items-center justify-center py-12 ${className}`}>
        <svg 
          className="animate-spin h-8 w-8 text-primary" 
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 24 24"
        >
          <circle 
            className="opacity-25" 
            cx="12" 
            cy="12" 
            r="10" 
            stroke="currentColor" 
            strokeWidth="4"
          />
          <path 
            className="opacity-75" 
            fill="currentColor" 
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
        <span className="mt-3 text-sm font-semibold text-secondary-500">
          Loading details...
        </span>
      </div>
    );
  }

  if (type === 'card') {
    return (
      <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 ${className}`}>
        {Array.from({ length: 3 }).map((_, idx) => (
          <div key={idx} className="p-6 bg-white border border-secondary-100 rounded-2xl shadow-sm animate-pulse">
            <div className="h-4 bg-secondary-100 rounded-md w-1/3 mb-4"></div>
            <div className="h-8 bg-secondary-200 rounded-md w-1/2 mb-2"></div>
            <div className="h-3 bg-secondary-100 rounded-md w-2/3"></div>
          </div>
        ))}
      </div>
    );
  }

  // Fallback: Text/List skeleton rows
  return (
    <div className={`space-y-4 py-4 ${className}`}>
      {Array.from({ length: rows }).map((_, idx) => (
        <div key={idx} className="flex items-center space-x-4 animate-pulse">
          <div className="h-10 w-10 bg-secondary-100 rounded-full flex-shrink-0"></div>
          <div className="flex-grow space-y-2">
            <div className="h-4 bg-secondary-200 rounded w-1/3"></div>
            <div className="h-3 bg-secondary-100 rounded w-2/3"></div>
          </div>
          <div className="h-6 w-16 bg-secondary-100 rounded"></div>
        </div>
      ))}
    </div>
  );
};

export default LoadingState;
