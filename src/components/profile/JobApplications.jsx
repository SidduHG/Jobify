import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useLocation } from 'react-router-dom';
import { User, Mail, Phone, Download, ChevronDown } from 'lucide-react';

const JobApplications = () => {
  const { jobId } = useParams();
  const location = useLocation();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [jobTitle, setJobTitle] = useState('');

  const token = localStorage.getItem('token');

  useEffect(() => {
    if (location.state?.jobTitle) {
      setJobTitle(location.state.jobTitle);
    }

    const fetchApplications = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/jobs/applications/job/${jobId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setApplications(res.data.data);
      } catch (error) {
        console.error("Error fetching applications:", error.response?.data || error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [jobId, token, location.state]);

   const handleStatusUpdate = async (applicationId, newStatus) => {
    try {
        // First update the status
        const updateResponse = await axios.put(
        `http://localhost:5000/api/jobs/applications/${applicationId}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
        );

        // Then send appropriate email if needed
        if (['Shortlisted', 'Hired', 'Rejected'].includes(newStatus)) {
        const application = applications.find(app => app._id === applicationId);
        await axios.post(
            'http://localhost:5000/api/jobs/send-status-email',
            {
            email: application.email,
            jobTitle: jobTitle,
            company: "Your Company Name", // Replace with dynamic value if available
            status: newStatus
            },
            { headers: { Authorization: `Bearer ${token}` } }
        );
        }

        // Update local state
        setApplications(applications.map(app => 
        app._id === applicationId ? { ...app, status: newStatus } : app
        ));

        // Show success message
        const statusMessages = {
        'Shortlisted': 'Candidate shortlisted and notified!',
        'Hired': 'Candidate hired and offer sent!',
        'Rejected': 'Candidate notified of rejection',
        'Under Review': 'Status updated to Under Review'
        };
        alert(statusMessages[newStatus] || 'Status updated successfully');

    } catch (err) {
        console.error("Error updating status:", err);
        alert(`Failed to update status: ${err.response?.data?.message || err.message}`);
    }
    };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Submitted': return 'bg-blue-100 text-blue-800';
      case 'Under Review': return 'bg-yellow-100 text-yellow-800';
      case 'Shortlisted': return 'bg-purple-100 text-purple-800';
      case 'Rejected': return 'bg-red-100 text-red-800';
      case 'Hired': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden mb-8">
          <div className="p-6 border-b">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">{jobTitle}</h1>
            <p className="text-gray-600">
              {applications.length} {applications.length === 1 ? 'application' : 'applications'} received
            </p>
          </div>
        </div>

        {applications.length === 0 ? (
          <div className="bg-white p-8 rounded-xl shadow-sm border text-center">
            <User className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-medium text-gray-600 mb-2">No applications yet</h3>
            <p className="text-gray-500">Check back later for applications</p>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map(app => (
              <div key={app._id} className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {app.firstName} {app.lastName}
                      </h3>
                      <div className="flex items-center text-gray-600 mt-1">
                        <Mail className="h-4 w-4 mr-2" />
                        <span>{app.email}</span>
                      </div>
                      {app.phone && (
                        <div className="flex items-center text-gray-600 mt-1">
                          <Phone className="h-4 w-4 mr-2" />
                          <span>{app.phone}</span>
                        </div>
                      )}
                    </div>
                    <div className="relative">
                      <select
                        value={app.status}
                        onChange={(e) => handleStatusUpdate(app._id, e.target.value)}
                        className={`appearance-none ${getStatusColor(app.status)} px-3 py-1 rounded-full text-xs font-medium pr-6`}
                      >
                        <option value="Submitted">Submitted</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Hired">Hired</option>
                      </select>
                      <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-current pointer-events-none" />
                    </div>
                  </div>

                  <div className="border-t pt-4 mt-4 flex flex-wrap justify-between items-center">
                    <div className="mb-2 sm:mb-0">
                      <span className="text-sm text-gray-500 mr-4">
                        Applied: {new Date(app.appliedAt).toLocaleDateString()}
                      </span>
                      {app.resume?.path && (
                        <a
                          href={`http://localhost:5000/${app.resume.path.replace(/\\/g, '/')}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-600 hover:text-blue-800 text-sm flex items-center"
                        >
                          <Download className="h-4 w-4 mr-1" /> Download Resume
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default JobApplications;