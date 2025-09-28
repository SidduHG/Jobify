import React from 'react';

const ActivityItem = ({ icon, title, description, time, darkMode }) => (
  <div className="flex items-start">
    <div className="flex-shrink-0 mt-1">
      {React.cloneElement(icon, { className: 'w-5 h-5' })}
    </div>
    <div className="ml-3">
      <p className="text-sm font-medium dark:text-white">{title}</p>
      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{description}</p>
      <p className={`text-xs mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{time}</p>
    </div>
  </div>
);

export default ActivityItem;