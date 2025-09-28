import React, { useEffect, useState } from 'react';
import axios from 'axios';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';

const AppliedJobs = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAppliedJobs = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/applications/applied-jobs', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setApplications(res.data.applications);
      } catch (error) {
        console.error('Failed to fetch applied jobs', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAppliedJobs();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-lg text-gray-500 animate-pulse">Loading your applications...</p>
      </div>
    );

  if (applications.length === 0)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600 text-center text-lg">
          You haven't applied to any jobs yet. Start exploring opportunities!
        </p>
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h2 className="text-3xl text-center underline font-bold text-gray-800 mb-8">Jobs You've Applied To</h2>

      <div className="space-y-6">
        {applications.map((app) => (
          <div
            key={app._id}
            className="bg-white border border-gray-200 rounded-2xl shadow-md p-6 flex flex-col md:flex-row justify-between items-start md:items-center transition hover:shadow-lg"
          >
            <div className="space-y-1">
              <h3 className="text-xl font-semibold text-blue-700">{app.jobId?.title}</h3>
              <p className="text-gray-600">{app.jobId?.company}</p>
              <p className="text-sm text-gray-500">
                Applied <span className="text-gray-600 font-medium">{moment(app.appliedAt).fromNow()}</span>
              </p>
              <span
                className={`inline-block mt-2 px-3 py-1 text-xs font-semibold rounded-full ${
                  app.status === 'Accepted'
                    ? 'bg-green-100 text-green-700'
                    : app.status === 'Rejected'
                    ? 'bg-red-100 text-red-700'
                    : 'bg-yellow-100 text-yellow-800'
                }`}
              >
                Status: {app.status}
              </span>
            </div>

            <button
              onClick={() => navigate(`/jobs/${app.jobId._id}`)}
              className="mt-4 md:mt-0 md:ml-6 bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 transition text-white px-5 py-2 text-sm font-medium rounded-xl"
            >
              View Job Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AppliedJobs;
