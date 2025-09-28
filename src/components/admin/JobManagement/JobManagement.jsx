import React, { useState, useEffect } from 'react';
import JobTable from './JobTable';
import { Filter, Search, Plus, Download } from 'lucide-react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';

const JobManagement = ({ darkMode }) => {
  const [jobStatusFilter, setJobStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 10;

  const fetchJobs = async (page = 1) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await axios.get('http://localhost:5000/api/admin/jobs', {
        params: {
          page,
          limit: itemsPerPage,
          status: jobStatusFilter === 'all' ? '' : jobStatusFilter,
          search: searchTerm
        },
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });

      const { data, total, totalPages } = response.data;
      setJobs(data);
      setTotalPages(totalPages);
      setCurrentPage(page);
    } catch (err) {
      console.error('Fetch error:', err);
      const errorMessage = err.response?.data?.message || err.message || 'Failed to load jobs';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const updateJobStatus = async (jobId, newStatus) => {
    try {
      await axios.patch(`http://localhost:5000/api/admin/jobs/${jobId}/status`, 
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      toast.success(`Job status updated to ${newStatus}`);
      fetchJobs(currentPage);
    } catch (err) {
      console.error('Update error:', err);
      const errorMessage = err.response?.data?.message || err.message || 'Failed to update status';
      toast.error(errorMessage);
    }
  };

  const handleAddJob = () => {
    toast.info('Add job functionality to be implemented');
  };

  const handleExportJobs = () => {
    toast.info('Export functionality to be implemented');
  };

  const handleViewJob = (jobId) => {
    console.log(`View job with ID: ${jobId}`);
  };

  const handlePageChange = (newPage) => {
    fetchJobs(newPage);
  };

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchJobs(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm, jobStatusFilter]);

  useEffect(() => {
    fetchJobs();
  }, []);

  if (loading && currentPage === 1) {
    return (
      <div className={`flex justify-center items-center h-64 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className={`animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 ${darkMode ? 'border-blue-400' : 'border-blue-600'}`}></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`flex flex-col justify-center items-center h-64 p-4 ${darkMode ? 'bg-gray-900 text-red-400' : 'bg-white text-red-600'}`}>
        <p>Error: {error}</p>
        <button
          onClick={() => fetchJobs()}
          className={`mt-4 px-4 py-2 rounded-md transition ${darkMode ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className={`space-y-6 p-4 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <ToastContainer 
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme={darkMode ? "dark" : "light"}
      />
      
      {/* Filters and Actions */}
      <div className={`rounded-xl shadow border-gray-600 p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="relative flex-grow max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className={`h-5 w-5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
            </div>
            <input
              type="text"
              placeholder="Search jobs by title or company..."
              className={`block w-full pl-10 pr-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                : 'border-gray-600 bg-white text-gray-900 placeholder-gray-500'
              }`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex flex-wrap gap-3 w-full sm:w-auto">
            <div className="flex items-center">
              <Filter className={`h-5 w-5 mr-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
              <select
                className={`border rounded-md shadow-sm pl-3 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  darkMode ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'border-gray-300 bg-white text-gray-900'
                }`}
                value={jobStatusFilter}
                onChange={(e) => setJobStatusFilter(e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="accepted">Accepted</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            
            <button
              onClick={handleAddJob}
              className={`flex items-center px-4 py-2 rounded-md transition ${
                darkMode ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Job
            </button>
            
            <button
              onClick={handleExportJobs}
              className={`flex items-center px-4 py-2 rounded-md transition ${
                darkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-200' 
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Jobs Table */}
      <div className={`rounded-xl shadow overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <JobTable
          jobs={jobs}
          darkMode={darkMode}
          onStatusChange={updateJobStatus}
          onViewJob={handleViewJob}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default JobManagement;