import React from 'react';
import { Calendar } from 'lucide-react';

const DateRangePicker = ({ range, setRange, darkMode }) => {
  return (
    <div className="relative">
      <Calendar className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${darkMode ? 'text-gray-300' : 'text-gray-500'}`} />
      <select
        value={range}
        onChange={(e) => setRange(e.target.value)}
        className={`pl-10 pr-4 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full ${
          darkMode 
            ? 'bg-gray-700 border-gray-600 text-white' 
            : 'bg-white border-gray-300 text-gray-900'
        }`}
      >
        <option value="7d">Last 7 days</option>
        <option value="30d">Last 30 days</option>
        <option value="90d">Last 90 days</option>
        <option value="365d">This year</option>
      </select>
    </div>
  );
};

export default DateRangePicker;