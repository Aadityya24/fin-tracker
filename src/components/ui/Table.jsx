import React from 'react';

const Table = ({
  headers = [],
  children,
  className = '',
  isLoading = false,
  emptyMessage = 'No data available',
}) => {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-secondary-100 bg-white shadow-sm">
      <div className="w-full overflow-x-auto">
        <table className={`w-full text-left border-collapse ${className}`}>
          {/* Table Header */}
          <thead className="bg-secondary-50/75 border-b border-secondary-100 text-xs font-semibold text-secondary-500 uppercase tracking-wider">
            <tr>
              {headers.map((header, idx) => (
                <th key={idx} className="px-6 py-4 font-bold">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          
          {/* Table Body */}
          <tbody className="divide-y divide-secondary-100 text-sm text-secondary-700">
            {isLoading ? (
              // Loading Skeleton Rows
              Array.from({ length: 3 }).map((_, rIdx) => (
                <tr key={rIdx} className="animate-pulse">
                  {headers.map((_, hIdx) => (
                    <td key={hIdx} className="px-6 py-4">
                      <div className="h-4 bg-secondary-100 rounded-md w-3/4"></div>
                    </td>
                  ))}
                </tr>
              ))
            ) : React.Children.count(children) === 0 ? (
              // Empty Table Message
              <tr>
                <td colSpan={headers.length} className="px-6 py-12 text-center text-secondary-400">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              // Render Table Rows
              children
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
