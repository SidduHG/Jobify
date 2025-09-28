import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import moment from 'moment';

const JobDetails = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/jobs/${id}`);
        setJob(res.data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load job details');
      } finally {
        setLoading(false);
      }
    };
    
    fetchJobDetails();
  }, [id]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleApplyClick = () => {
    navigate(`/applyjob/${id}`); // Navigate to application form with job ID
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (error) return <div className="text-center py-20 text-red-500">{error}</div>;
  if (!job) return <div className="text-center py-20">Job not found</div>;
return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Job Header */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">{job.title}</h1>
          <p className="text-lg text-gray-600 mb-4">{job.company}</p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
              {job.type}
            </span>
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
              {job.location}
            </span>
            {job.salary && (
              <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                {job.salary}
              </span>
            )}
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">
                Posted {moment(job.postedAt).fromNow()}
              </p>
              <p className={`text-sm font-medium ${moment(job.deadline).isBefore() ? 'text-red-500' : 'text-green-500'}`}>
                {moment(job.deadline).isBefore() ? 'Applications closed' : `Apply before ${moment(job.deadline).format('MMM D, YYYY')}`}
              </p>
            </div>
            <button 
              className={`px-6 py-2 rounded-md text-white font-medium ${moment(job.deadline).isBefore() ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
              disabled={moment(job.deadline).isBefore()}
              onClick={handleApplyClick}
            >
              {moment(job.deadline).isBefore() ? 'Closed' : 'Apply Now'}
            </button>
          </div>
        </div>
      </div>

      {/* Job Details Sections */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Job Description</h2>
          <div className="prose max-w-none">
            <p className="text-gray-700 mb-4">{job.description}</p>
            
            <h3 className="font-semibold text-gray-800 mb-2">Responsibilities:</h3>
            <ul className="list-disc pl-5 mb-4 text-gray-700 space-y-1">
              {job.responsibilities?.map((item, index) => (
                <li key={index}>{item}</li>
              )) || (
                <li>No specific responsibilities listed</li>
              )}
            </ul>
            
            <h3 className="font-semibold text-gray-800 mb-2">Requirements:</h3>
            <ul className="list-disc pl-5 mb-4 text-gray-700 space-y-1">
              {job.requirements?.map((item, index) => (
                <li key={index}>{item}</li>
              )) || (
                <li>No specific requirements listed</li>
              )}
            </ul>
            
            {job.skills && job.skills.length > 0 && (
              <>
                <h3 className="font-semibold text-gray-800 mb-2">Skills:</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {job.skills.map((skill, index) => (
                    <span key={index} className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Additional Information */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Additional Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Job Location(s)</h3>
              <p className="text-gray-700">{job.location}</p>
              
              <h3 className="font-semibold text-gray-800 mt-4 mb-2">Experience</h3>
              <p className="text-gray-700">{job.experience || 'Not specified'}</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Work Details</h3>
              <p className="text-gray-700">
                {job.workDays ? `${job.workDays} days/week` : 'Not specified'}
              </p>
              
              <h3 className="font-semibold text-gray-800 mt-4 mb-2">Job Type/Timing</h3>
              <p className="text-gray-700">
                {job.jobType || 'Not specified'} · {job.jobTiming || 'Not specified'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Refer and Earn Section */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Refer and Earn</h2>
          <p className="text-gray-700 mb-4">
            Know someone who would be perfect for this role? Refer them and earn a reward when they get hired!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-2">Share this job</h3>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={window.location.href}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                />
                <button
                  onClick={copyToClipboard}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700"
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
            
            <div className="flex-1 bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-2">Referral Bonus</h3>
              <p className="text-gray-700">
                Earn ₹5,000 when your referral completes 3 months in the company.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
        <p className="text-sm text-yellow-800">
          <strong>Note:</strong> If an employer asks you to pay any kind of fee, please notify us immediately. 
          We do not charge any fee from applicants and we do not allow other companies to do so.
        </p>
      </div>
    </div>
  );
};

export default JobDetails;