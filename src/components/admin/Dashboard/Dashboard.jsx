import React, { useState, useEffect } from 'react';
import StatsCard from './StatsCard';
import ActivityItem from './ActivityItem';
import QuickAction from './QuickAction';
import axios from 'axios';
import { Briefcase, Users, User, FileText, Mail, BarChart2, RefreshCw } from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = ({ darkMode }) => {
  const [stats, setStats] = useState({
    totalJobs: 0,
    pendingJobs: 0,
    activeUsers: 0,
    newUsers: 0,
    applications: 0
  });

  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5000/api/admin/dashboard', {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        const data = response.data;

        setStats(data.stats);
        setRecentActivity(
          data.recentActivity.map(activity => ({
            ...activity,
            icon: getActivityIcon(activity.icon)
          }))
        );

        // Sample chart data - replace with your actual data from API
        setChartData({
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
          datasets: [
            {
              label: 'Job Postings',
              data: [12, 19, 3, 5, 2, 3, 15],
              backgroundColor: darkMode ? 'rgba(59, 130, 246, 0.8)' : 'rgba(59, 130, 246, 0.6)',
              borderColor: darkMode ? 'rgba(59, 130, 246, 1)' : 'rgba(59, 130, 246, 1)',
              borderWidth: 1,
            },
            {
              label: 'Applications',
              data: [8, 15, 10, 12, 6, 8, 20],
              backgroundColor: darkMode ? 'rgba(16, 185, 129, 0.8)' : 'rgba(16, 185, 129, 0.6)',
              borderColor: darkMode ? 'rgba(16, 185, 129, 1)' : 'rgba(16, 185, 129, 1)',
              borderWidth: 1,
            }
          ]
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [darkMode]);

  const getActivityIcon = (iconName) => {
    switch(iconName) {
      case 'Briefcase':
        return <Briefcase className="text-blue-500" />;
      case 'Users':
        return <Users className="text-green-500" />;
      case 'FileText':
        return <FileText className="text-purple-500" />;
      case 'Mail':
        return <Mail className="text-yellow-500" />;
      default:
        return <Briefcase className="text-blue-500" />;
    }
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: darkMode ? '#E5E7EB' : '#374151',
        }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      },
    },
    scales: {
      x: {
        grid: {
          color: darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
        },
        ticks: {
          color: darkMode ? '#E5E7EB' : '#374151',
        }
      },
      y: {
        grid: {
          color: darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
        },
        ticks: {
          color: darkMode ? '#E5E7EB' : '#374151',
        }
      }
    },
    maintainAspectRatio: false,
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>;
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatsCard 
          title="Total Jobs" 
          value={stats.totalJobs} 
          icon={<Briefcase />} 
          color="blue" 
          trend="up" 
          change="12% from last month"
          darkMode={darkMode}
        />
        <StatsCard 
          title="Pending Jobs" 
          value={stats.pendingJobs} 
          icon={<FileText />} 
          color="yellow" 
          trend="down" 
          change="5% from last week"
          darkMode={darkMode}
        />
        <StatsCard 
          title="Active Users" 
          value={stats.activeUsers} 
          icon={<Users />} 
          color="green" 
          trend="up" 
          change="8% from yesterday"
          darkMode={darkMode}
        />
        <StatsCard 
          title="New Users" 
          value={stats.newUsers} 
          icon={<User />} 
          color="purple" 
          trend="up" 
          change="15% from last week"
          darkMode={darkMode}
        />
        <StatsCard 
          title="Applications" 
          value={stats.applications} 
          icon={<FileText />} 
          color="red" 
          trend="up" 
          change="22% from last month"
          darkMode={darkMode}
        />
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Job Postings Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold dark:text-white">Job Postings Overview</h3>
            <div className="flex space-x-2">
              <button className="px-3 py-1 text-xs bg-blue-50 dark:bg-blue-900 text-blue-600 dark:text-blue-100 rounded-full">
                Monthly
              </button>
              <button className="px-3 py-1 text-xs bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full">
                Weekly
              </button>
            </div>
          </div>
          <div className="h-64">
            {chartData ? (
              <Bar data={chartData} options={chartOptions} />
            ) : (
              <div className="h-full bg-gray-50 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                <BarChart2 className="w-16 h-16 text-gray-300 dark:text-gray-500" />
              </div>
            )}
          </div>
        </div>
        
        {/* Recent Activity */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold dark:text-white">Recent Activity</h3>
            <button 
              onClick={() => {}}
              className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <RefreshCw className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </button>
          </div>
          <div className="space-y-4">
            {recentActivity.map(activity => (
              <ActivityItem 
                key={activity.id}
                icon={activity.icon}
                title={activity.title}
                description={activity.description}
                time={activity.time}
                darkMode={darkMode}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold dark:text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <QuickAction 
            icon={<Briefcase className="w-6 h-6" />}
            title="Add New Job"
            description="Post a new job listing"
            action={() => {}}
            color="blue"
            darkMode={darkMode}
          />
          <QuickAction 
            icon={<User className="w-6 h-6" />}
            title="Invite User"
            description="Send invitation to new admin"
            action={() => {}}
            color="green"
            darkMode={darkMode}
          />
          <QuickAction 
            icon={<FileText className="w-6 h-6" />}
            title="Generate Report"
            description="Create monthly analytics report"
            action={() => {}}
            color="purple"
            darkMode={darkMode}
          />
          <QuickAction 
            icon={<Mail className="w-6 h-6" />}
            title="Send Newsletter"
            description="Email all users"
            action={() => {}}
            color="yellow"
            darkMode={darkMode}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;