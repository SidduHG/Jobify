import React, { useState, useEffect } from 'react';
import CategoryItem from './CategoryItem';
import { Download } from 'lucide-react';
import { Bar, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import DateRangePicker from './DateRangePicker';
import axios from 'axios';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Analytics = ({ darkMode }) => {
  const [loading, setLoading] = useState(true);
  const [overview, setOverview] = useState(null);
  const [growthData, setGrowthData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [userActivity, setUserActivity] = useState([]);
  const [applicationStatus, setApplicationStatus] = useState([]);
  const [range, setRange] = useState('7d');
  const [exportLoading, setExportLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      const [overviewRes, growthRes, categoriesRes, activityRes, statusRes] = await Promise.all([
        axios.get('http://localhost:5000/api/analytics/overview', {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        axios.get(`http://localhost:5000/api/analytics/growth?range=${range}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        axios.get('http://localhost:5000/api/analytics/categories', {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        axios.get(`http://localhost:5000/api/analytics/users?range=${range}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        axios.get('http://localhost:5000/api/analytics/applications', {
          headers: { 'Authorization': `Bearer ${token}` }
        })
      ]);

      setOverview(overviewRes.data);
      setGrowthData(growthRes.data);
      setCategories(categoriesRes.data);
      setUserActivity(activityRes.data);
      setApplicationStatus(statusRes.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [range]);

  const handleExport = async (format) => {
    try {
      setExportLoading(true);
      if (format === 'csv') {
        window.location.href = 'http://localhost:5000/api/analytics/export/csv';
        return;
      }
      alert(`${format.toUpperCase()} export is not implemented yet`);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setExportLoading(false);
    }
  };

  // Chart data preparation
  const growthChartData = {
    labels: growthData.map(item => item.date),
    datasets: [
      {
        label: 'Jobs Posted',
        data: growthData.map(item => item.count),
        backgroundColor: darkMode ? 'rgba(59, 130, 246, 0.7)' : 'rgba(29, 78, 216, 0.7)',
        borderColor: darkMode ? 'rgb(59, 130, 246)' : 'rgb(29, 78, 216)',
        borderWidth: 1,
      }
    ]
  };

  const userActivityData = {
    labels: userActivity.map(item => item.date),
    datasets: [
      {
        label: 'New Users',
        data: userActivity.map(item => item.count),
        backgroundColor: darkMode ? 'rgba(16, 185, 129, 0.7)' : 'rgba(5, 150, 105, 0.7)',
        borderColor: darkMode ? 'rgb(16, 185, 129)' : 'rgb(5, 150, 105)',
        borderWidth: 1,
      }
    ]
  };

  const statusChartData = {
    labels: applicationStatus.map(item => item.status),
    datasets: [
      {
        data: applicationStatus.map(item => item.count),
        backgroundColor: [
          darkMode ? 'rgba(59, 130, 246, 0.7)' : 'rgba(29, 78, 216, 0.7)',
          darkMode ? 'rgba(16, 185, 129, 0.7)' : 'rgba(5, 150, 105, 0.7)',
          darkMode ? 'rgba(245, 158, 11, 0.7)' : 'rgba(217, 119, 6, 0.7)',
          darkMode ? 'rgba(244, 63, 94, 0.7)' : 'rgba(220, 38, 38, 0.7)',
          darkMode ? 'rgba(139, 92, 246, 0.7)' : 'rgba(109, 40, 217, 0.7)',
        ],
        borderColor: darkMode ? 'rgba(31, 41, 55, 0.8)' : 'rgba(255, 255, 255, 0.8)',
        borderWidth: 1,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: darkMode ? '#e5e7eb' : '#374151',
          font: {
            size: 14
          }
        }
      },
      tooltip: {
        backgroundColor: darkMode ? '#1f2937' : '#ffffff',
        titleColor: darkMode ? '#f3f4f6' : '#111827',
        bodyColor: darkMode ? '#e5e7eb' : '#374151',
        borderColor: darkMode ? '#4b5563' : '#d1d5db',
        borderWidth: 1,
        padding: 12,
        boxShadow: '0px 2px 8px rgba(0,0,0,0.1)'
      }
    },
    scales: {
      x: {
        ticks: {
          color: darkMode ? '#9ca3af' : '#6b7280',
          font: {
            size: 12
          }
        },
        grid: {
          color: darkMode ? 'rgba(75, 85, 99, 0.3)' : 'rgba(209, 213, 219, 0.8)',
          drawBorder: false
        }
      },
      y: {
        ticks: {
          color: darkMode ? '#9ca3af' : '#6b7280',
          font: {
            size: 12
          },
          precision: 0
        },
        grid: {
          color: darkMode ? 'rgba(75, 85, 99, 0.3)' : 'rgba(209, 213, 219, 0.8)',
          drawBorder: false
        }
      }
    },
    maintainAspectRatio: false
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className={`animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 ${darkMode ? 'border-blue-500' : 'border-blue-600'}`}></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4">
      {/* Analytics Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'Total Jobs', value: overview?.totalJobs || 0, color: 'blue' },
          { title: 'Total Applications', value: overview?.totalApplications || 0, color: 'purple' },
          { title: 'Total Users', value: overview?.totalUsers || 0, color: 'green' }
        ].map((card, index) => (
          <div 
            key={index} 
            className={`rounded-xl shadow p-6 transition-all hover:shadow-lg ${
              darkMode ? 'bg-gray-800' : 'bg-white'
            }`}
          >
            <h3 className={`text-lg font-medium mb-2 ${
              darkMode ? 'text-gray-300' : 'text-gray-500'
            }`}>
              {card.title}
            </h3>
            <p className={`text-3xl font-bold ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {card.value.toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      {/* Platform Growth and Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-xl shadow p-6 transition-all hover:shadow-lg bg-white dark:bg-gray-800">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold dark:text-white">Platform Growth</h3>
            <DateRangePicker range={range} setRange={setRange} darkMode={darkMode} />
          </div>
          <div className="h-80">
            <Bar data={growthChartData} options={chartOptions} />
          </div>
        </div>
        
        <div className="rounded-xl shadow p-6 transition-all hover:shadow-lg bg-white dark:bg-gray-800">
          <h3 className="text-lg font-semibold dark:text-white mb-4">Top Job Categories</h3>
          <div className="space-y-4">
            {categories.length > 0 ? (
              categories.map((category, index) => {
                const total = categories.reduce((sum, item) => sum + item.count, 0);
                const percentage = Math.round((category.count / total) * 100);
                const colors = ['blue', 'purple', 'green', 'yellow', 'gray'];
                return (
                  <CategoryItem 
                    key={category.category}
                    title={category.category} 
                    count={category.count} 
                    percentage={percentage} 
                    color={colors[index % colors.length]}
                    darkMode={darkMode}
                  />
                );
              })
            ) : (
              <p className={`text-center py-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                No category data available
              </p>
            )}
          </div>
        </div>
      </div>

      {/* User Engagement */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl shadow p-6 transition-all hover:shadow-lg bg-white dark:bg-gray-800">
          <h3 className="text-lg font-semibold dark:text-white mb-4">User Activity</h3>
          <div className="h-64">
            <Bar data={userActivityData} options={chartOptions} />
          </div>
        </div>
        
        <div className="rounded-xl shadow p-6 transition-all hover:shadow-lg bg-white dark:bg-gray-800">
          <h3 className="text-lg font-semibold dark:text-white mb-4">Application Status</h3>
          <div className="h-64">
            <Pie data={statusChartData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Export Section */}
      <div className="rounded-xl shadow p-6 transition-all hover:shadow-lg bg-white dark:bg-gray-800">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h3 className="text-lg font-semibold dark:text-white mb-2">Export Analytics Data</h3>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Download comprehensive reports in various formats for further analysis.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 w-full md:w-auto">
            {['csv', 'pdf', 'excel'].map((format) => (
              <button 
                key={format}
                onClick={() => handleExport(format)}
                disabled={exportLoading}
                className={`flex items-center px-4 py-2 rounded-md transition disabled:opacity-50 ${
                  format === 'csv' ? 'bg-blue-600 hover:bg-blue-700' :
                  format === 'pdf' ? 'bg-green-600 hover:bg-green-700' :
                  'bg-purple-600 hover:bg-purple-700'
                } text-white`}
              >
                {exportLoading ? (
                  <span className="inline-block h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                ) : (
                  <Download className="w-4 h-4 mr-2" />
                )}
                {format.toUpperCase()} Export
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;