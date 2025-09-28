import React from 'react';

const LoadingOverlay = ({ darkMode }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className={`bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl flex items-center space-x-4 ${darkMode ? 'border border-gray-700' : ''}`}>
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        <span className="text-gray-700 dark:text-gray-200">Loading data...</span>
      </div>
    </div>
  );
};

export default LoadingOverlay;