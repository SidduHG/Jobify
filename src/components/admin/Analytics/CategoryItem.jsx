import React from 'react';

const CategoryItem = ({ title, count, percentage, color, darkMode }) => {
  const colors = {
    blue: {
      bg: 'bg-blue-500',
      text: darkMode ? 'text-blue-400' : 'text-blue-600',
      bgDark: 'bg-blue-600'
    },
    purple: {
      bg: 'bg-purple-500',
      text: darkMode ? 'text-purple-400' : 'text-purple-600',
      bgDark: 'bg-purple-600'
    },
    green: {
      bg: 'bg-green-500',
      text: darkMode ? 'text-green-400' : 'text-green-600',
      bgDark: 'bg-green-600'
    },
    yellow: {
      bg: 'bg-yellow-500',
      text: darkMode ? 'text-yellow-400' : 'text-yellow-600',
      bgDark: 'bg-yellow-600'
    },
    gray: {
      bg: 'bg-gray-500',
      text: darkMode ? 'text-gray-400' : 'text-gray-600',
      bgDark: 'bg-gray-600'
    }
  };

  return (
    <div className="mb-3">
      <div className="flex justify-between items-center mb-1">
        <span className={`text-sm font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
          {title}
        </span>
        <span className={`text-xs font-semibold ${colors[color].text}`}>
          {count} ({percentage}%)
        </span>
      </div>
      <div className={`w-full rounded-full h-2.5 ${darkMode ? 'bg-gray-600' : 'bg-gray-200'}`}>
        <div 
          className={`h-2.5 rounded-full ${darkMode ? colors[color].bgDark : colors[color].bg}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default CategoryItem;