import React from 'react';
import { 
  Briefcase, Users, Home, Settings, LogOut, 
  BarChart2, HelpCircle, ChevronLeft, ChevronRight 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Sidebar = ({ activeTab, setActiveTab, sidebarCollapsed, setSidebarCollapsed, darkMode }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className={`${sidebarCollapsed ? 'w-20' : 'w-64'} bg-white dark:bg-gray-800 shadow-md transition-all duration-300 fixed h-full z-10`}>
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
        {!sidebarCollapsed && <h1 className="text-xl font-bold text-gray-800 dark:text-white">Admin Dashboard</h1>}
        <button 
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          {sidebarCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>
      <nav className="p-4">
        <ul className="space-y-2">
          <li>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center p-3 rounded-lg transition ${activeTab === 'dashboard' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900 dark:text-blue-100' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
            >
              <Home className="w-5 h-5 mr-3" />
              {!sidebarCollapsed && 'Dashboard'}
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab('jobs')}
              className={`w-full flex items-center p-3 rounded-lg transition ${activeTab === 'jobs' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900 dark:text-blue-100' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
            >
              <Briefcase className="w-5 h-5 mr-3" />
              {!sidebarCollapsed && 'Job Management'}
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center p-3 rounded-lg transition ${activeTab === 'users' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900 dark:text-blue-100' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
            >
              <Users className="w-5 h-5 mr-3" />
              {!sidebarCollapsed && 'User Management'}
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`w-full flex items-center p-3 rounded-lg transition ${activeTab === 'analytics' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900 dark:text-blue-100' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
            >
              <BarChart2 className="w-5 h-5 mr-3" />
              {!sidebarCollapsed && 'Analytics'}
            </button>
          </li>
        </ul>
        <div className="mt-8 pt-4 border-t border-gray-200 dark:border-gray-700">
          <button className="w-full flex items-center p-3 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition">
            <Settings className="w-5 h-5 mr-3" />
            {!sidebarCollapsed && 'Settings'}
          </button>
          <button className="w-full flex items-center p-3 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition">
            <HelpCircle className="w-5 h-5 mr-3" />
            {!sidebarCollapsed && 'Help Center'}
          </button>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center p-3 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition"
          >
            <LogOut className="w-5 h-5 mr-3" />
            {!sidebarCollapsed && 'Logout'}
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;