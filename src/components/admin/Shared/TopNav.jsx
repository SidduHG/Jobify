import React, { useState } from 'react';
import { Bell, Moon, Sun, RefreshCw } from 'lucide-react';

const TopNav = ({ activeTab, darkMode, setDarkMode, refreshData }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [unreadNotifications] = useState(3);

  return (
    <div className="flex justify-between items-center mb-8">
      <h2 className="text-2xl font-bold">
        {activeTab === 'dashboard' && 'Dashboard Overview'}
        {activeTab === 'jobs' && 'Job Management'}
        {activeTab === 'users' && 'User Management'}
        {activeTab === 'analytics' && 'Platform Analytics'}
      </h2>
      
      <div className="flex items-center space-x-4">
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
        
        <button 
          onClick={refreshData}
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          title="Refresh data"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
        
        <div className="relative">
          <button className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition relative">
            <Bell className="w-5 h-5" />
            {unreadNotifications > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {unreadNotifications}
              </span>
            )}
          </button>
        </div>
        
        <div className="relative">
          <button 
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center space-x-2 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
              AJ
            </div>
            <span className="font-medium">Admin</span>
          </button>
          
          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 z-20">
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">Your Profile</a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">Settings</a>
              <a href="/" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">Sign out</a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TopNav;