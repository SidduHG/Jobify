import React, { useState, useEffect } from 'react';
import Sidebar from '../components/admin/Shared/Sidebar';
import TopNav from '../components/admin/Shared/TopNav';
import LoadingOverlay from '../components/admin/Shared/LoadingOverlay';
import Dashboard from '../components/admin/Dashboard/Dashboard';
import UserManagement from '../components/admin/UserManagement/UserManagement';
import JobManagement from '../components/admin/JobManagement/JobManagement';
import Analytics from '../components/admin/Analytics/Analytics';

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [activeTab]);

  const refreshData = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  return (
    <div className={`flex flex-col md:flex-row min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'}`}>
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
        darkMode={darkMode}
      />
      
      <div className={`flex-1 p-6 transition-all duration-300 ${sidebarCollapsed ? 'md:ml-20' : 'md:ml-64'}`}>
        <TopNav 
          activeTab={activeTab} 
          darkMode={darkMode} 
          setDarkMode={setDarkMode}
          refreshData={refreshData}
        />
        
        {isLoading && <LoadingOverlay darkMode={darkMode} />}
        
        {activeTab === 'dashboard' && <Dashboard darkMode={darkMode} />}
        {activeTab === 'users' && <UserManagement darkMode={darkMode} />}
        {activeTab === 'jobs' && <JobManagement darkMode={darkMode} />}
        {activeTab === 'analytics' && <Analytics darkMode={darkMode} />}
      </div>
    </div>
  );
};

export default AdminPage;