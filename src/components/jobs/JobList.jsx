import React, { useState, useEffect } from 'react';
import axios from 'axios';
import JobCard from './JobCard';

const JobsList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/jobs');
        setJobs(res.data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch jobs');
      } finally {
        setLoading(false);
      }
    };
    
    fetchJobs();
  }, []);

  if (loading) return <div className="jobs-loading">Loading jobs...</div>;
  if (error) return <div className="jobs-error">{error}</div>;

  return (
    <div className="jobs-list">
      <h1>Available Jobs</h1>
      <div className="jobs-grid">
        {jobs.map(job => (
          <JobCard key={job._id} jobId={job._id} />
        ))}
      </div>
      {jobs.length === 0 && (
        <p>No jobs available at the moment.</p>
      )}
    </div>
  );
};

export default JobsList;