import React from 'react';

const QuickAction = ({ icon, title, description, action, color, darkMode }) => {
  const colors = {
    blue: {
      bg: 'bg-blue-50 dark:bg-blue-900/30',
      iconBg: 'bg-blue-100 dark:bg-blue-800 text-blue-600 dark:text-blue-400'
    },
    green: {
      bg: 'bg-green-50 dark:bg-green-900/30',
      iconBg: 'bg-green-100 dark:bg-green-800 text-green-600 dark:text-green-400'
    },
    purple: {
      bg: 'bg-purple-50 dark:bg-purple-900/30',
      iconBg: 'bg-purple-100 dark:bg-purple-800 text-purple-600 dark:text-purple-400'
    },
    yellow: {
      bg: 'bg-yellow-50 dark:bg-yellow-900/30',
      iconBg: 'bg-yellow-100 dark:bg-yellow-800 text-yellow-600 dark:text-yellow-400'
    }
  };

  return (
    <button 
      onClick={action}
      className={`p-4 rounded-lg text-left transition ${colors[color].bg} hover:shadow-md ${darkMode ? 'border border-gray-700 hover:border-gray-600' : ''}`}
    >
      <div className={`rounded-full p-3 w-12 h-12 flex items-center justify-center mb-3 ${colors[color].iconBg}`}>
        {React.cloneElement(icon, { className: 'w-6 h-6' })}
      </div>
      <h4 className="font-medium dark:text-white">{title}</h4>
      <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{description}</p>
    </button>
  );
};

export default QuickAction;