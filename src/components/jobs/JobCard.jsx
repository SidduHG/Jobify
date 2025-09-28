import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import moment from 'moment';

const JobCard = ({ jobId }) => {
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/jobs/${jobId}`);
        setJob(res.data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load job');
      } finally {
        setLoading(false);
      }
    };
    
    fetchJob();
  }, [jobId]);

  if (loading) return <div className="job-card-loading">Loading...</div>;
  if (error) return <div className="job-card-error">{error}</div>;
  if (!job) return <div className="job-card-not-found">Job not found</div>;

  return (
    <div className="job-card">
      <div className="job-card-header">
        {job.logo && (
          <img src={job.logo} alt={`${job.company} logo`} className="company-logo" />
        )}
        <div>
          <h3>{job.title}</h3>
          <p>{job.company}</p>
        </div>
      </div>
      
      <div className="job-card-details">
        <span>{job.location}</span>
        <span>{job.type}</span>
        {job.duration && <span>{job.duration}</span>}
      </div>
      
      <div className="job-card-salary">
        <span>{job.salary}</span>
      </div>
      
      <div className="job-card-footer">
        <span>Posted {moment(job.postedAt).fromNow()}</span>
        <Link to={`/jobs/${job._id}`} className="view-details-btn">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default JobCard;