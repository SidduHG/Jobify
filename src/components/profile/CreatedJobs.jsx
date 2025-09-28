import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Briefcase, Clock, MapPin } from 'lucide-react';

const CreatedJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchCreatedJobs = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/jobs/created-jobs', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setJobs(res.data.data);
      } catch (error) {
        console.error('Error fetching created jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCreatedJobs();
  }, [token]);

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-500 text-lg">
        Loading your posted jobs...
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-3xl text-center underline font-bold mb-6 text-gray-800">Your Posted Jobs</h2>

      {jobs.length === 0 ? (
        <div className="text-gray-500 bg-gray-50 p-6 rounded-md text-center shadow-sm border">
          You haven't posted any jobs yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map(job => (
            <div key={job._id} className="bg-white border hover:shadow-lg transition-shadow rounded-xl p-5">
              <h3 className="text-xl font-semibold text-blue-800 mb-1">{job.title}</h3>
              <p className="text-sm text-gray-600 mb-2 flex items-center">
                <Briefcase className="h-4 w-4 mr-1" /> {job.company}
              </p>
              <p className="text-sm text-gray-600 mb-2 flex items-center">
                <MapPin className="h-4 w-4 mr-1" /> {job.location}
              </p>
              <p className="text-gray-700 text-sm line-clamp-3">
                {job.description?.slice(0, 120) || 'No description provided'}...
              </p>
              <div className="flex justify-between items-center mt-4">
                <p className="text-xs text-gray-400 flex items-center">
                  <Clock className="h-3 w-3 mr-1" />
                  Posted {new Date(job.postedAt).toLocaleDateString()}
                </p>
                <Link
                  to={`/job-applications/${job._id}`}
                  state={{ jobTitle: job.title }}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  View Applications →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CreatedJobs;