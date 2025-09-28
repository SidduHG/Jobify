import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import moment from 'moment';
import { 
  Briefcase, FileText, Search, Bookmark, User,
  MapPin, Clock, DollarSign, Calendar, ArrowRight,
  Plus, Home, Building, Users, File, Bell, ChevronDown,
  Star, Rocket, Target, Zap, Award, Globe
} from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from '../components/userComponents/Navbar';

const UserPage = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Fetch jobs from API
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

  // Get first 4 of each category
  const featuredInternships = jobs.filter(job => job.type === 'Internship').slice(0, 4);
  const featuredJobs = jobs.filter(job => job.type !== 'Internship').slice(0, 4);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p className="mt-4 text-lg font-medium text-gray-700">Loading opportunities...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center max-w-md p-6 bg-white rounded-xl shadow-md">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">Oops! Something went wrong</h3>
        <p className="text-gray-600 mb-4">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          Try Again
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-blue-600 to-indigo-700 py-20 px-4 sm:px-6 lg:px-8 text-white overflow-hidden">
          <div className="max-w-7xl mx-auto relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Launch Your <span className="text-yellow-300">Dream Career</span>
              </h1>
              <p className="text-xl sm:text-2xl max-w-3xl mx-auto mb-8">
                Discover thousands of internships and jobs from top companies worldwide
              </p>
              <div className="relative max-w-md mx-auto">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-blue-500" />
                <input
                  type="text"
                  placeholder="Search opportunities..."
                  className="w-full pl-12 pr-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300 shadow-lg"
                />
              </div>
            </motion.div>
          </div>
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-500 rounded-full opacity-20"></div>
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-purple-500 rounded-full opacity-20"></div>
        </section>

        {/* Stats Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: <Briefcase className="h-8 w-8" />, value: "10,000+", label: "Opportunities" },
                { icon: <Building className="h-8 w-8" />, value: "2,500+", label: "Companies" },
                { icon: <Users className="h-8 w-8" />, value: "500,000+", label: "Candidates" },
                { icon: <Award className="h-8 w-8" />, value: "95%", label: "Success Rate" }
              ].map((stat, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-50 p-6 rounded-xl text-center"
                >
                  <div className="flex justify-center mb-3 text-blue-600">
                    {stat.icon}
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                  <p className="text-gray-600">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Host Opportunity */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              whileHover={{ scale: 1.01 }}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100 shadow-sm"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="mb-6 md:mb-0">
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">Host an Opportunity</h2>
                  <p className="text-gray-600 max-w-2xl">
                    Create internship or job listings to find the best talent for your organization. 
                    Our platform connects you with qualified candidates worldwide.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <motion.button 
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => navigate('/jobform')}
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-lg flex items-center justify-center shadow-md"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Post Internship
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg flex items-center justify-center shadow-md"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Post Job
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Quick Links */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Find What You're Looking For</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { 
                  icon: <Briefcase className="h-6 w-6 text-blue-600" />, 
                  title: "Internships", 
                  description: "Gain valuable experience and build your career foundation", 
                  color: "blue",
                  link: "/jobs"
                },
                { 
                  icon: <FileText className="h-6 w-6 text-green-600" />, 
                  title: "Jobs", 
                  description: "Find your next career opportunity with top employers", 
                  color: "green",
                  link: "/jobs"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className={`bg-gradient-to-br from-${item.color}-50 to-white p-6 rounded-2xl border border-${item.color}-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer`}
                  onClick={() => navigate(item.link)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 bg-${item.color}-100 rounded-lg`}>
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </div>
                    <ArrowRight className={`h-5 w-5 text-${item.color}-600`} />
                  </div>
                  <div className={`text-sm text-${item.color}-600 font-medium flex justify-end`}>
                    Explore all {item.title.toLowerCase()} →
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Internships */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Featured Internships</h2>
                <p className="text-gray-600">Gain real-world experience with top companies</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/internships')}
                className="mt-4 sm:mt-0 text-blue-600 hover:text-blue-700 font-medium flex items-center"
              >
                View all internships <ArrowRight className="h-4 w-4 ml-1" />
              </motion.button>
            </div>
            
            {featuredInternships.length === 0 ? (
              <div className="bg-white rounded-xl p-8 text-center shadow-sm">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="mt-2 text-lg font-medium text-gray-900">No internships available</h3>
                <p className="mt-1 text-gray-500">Check back later for new opportunities</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredInternships.map((job, index) => (
                  <motion.div
                    key={job._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all border border-gray-100"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        {job.logo ? (
                          <img 
                            src={job.logo} 
                            alt={`${job.company} logo`} 
                            className="h-12 w-12 rounded-md object-contain border border-gray-200"
                          />
                        ) : (
                          <div className="h-12 w-12 rounded-md bg-blue-100 flex items-center justify-center">
                            <Briefcase className="h-6 w-6 text-blue-600" />
                          </div>
                        )}
                        <div>
                          <h3 className="font-semibold text-gray-900">{job.title}</h3>
                          <p className="text-blue-600">{job.company}</p>
                        </div>
                      </div>
                      <button className="text-gray-400 hover:text-yellow-500 transition-colors">
                        <Bookmark className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2 flex-shrink-0 text-gray-500" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="h-4 w-4 mr-2 flex-shrink-0 text-gray-500" />
                        <span>{job.duration}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <DollarSign className="h-4 w-4 mr-2 flex-shrink-0 text-gray-500" />
                        <span>{job.salary || 'Stipend available'}</span>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                      <span className="text-xs text-gray-400">Posted {moment(job.postedAt).fromNow()}</span>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate(`/jobs/${job._id}`)}
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center"
                      >
                        View Details <ArrowRight className="h-4 w-4 ml-1" />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Featured Jobs */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Featured Jobs</h2>
                <p className="text-gray-600">Discover your next career move</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/jobs')}
                className="mt-4 sm:mt-0 text-blue-600 hover:text-blue-700 font-medium flex items-center"
              >
                View all jobs <ArrowRight className="h-4 w-4 ml-1" />
              </motion.button>
            </div>
            
            {featuredJobs.length === 0 ? (
              <div className="bg-gray-50 rounded-xl p-8 text-center shadow-sm">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="mt-2 text-lg font-medium text-gray-900">No jobs available</h3>
                <p className="mt-1 text-gray-500">Check back later for new opportunities</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredJobs.map((job, index) => (
                  <motion.div
                    key={job._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all border border-gray-100"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        {job.logo ? (
                          <img 
                            src={job.logo} 
                            alt={`${job.company} logo`} 
                            className="h-12 w-12 rounded-md object-contain border border-gray-200"
                          />
                        ) : (
                          <div className="h-12 w-12 rounded-md bg-green-100 flex items-center justify-center">
                            <Briefcase className="h-6 w-6 text-green-600" />
                          </div>
                        )}
                        <div>
                          <h3 className="font-semibold text-gray-900">{job.title}</h3>
                          <p className="text-green-600">{job.company}</p>
                        </div>
                      </div>
                      <button className="text-gray-400 hover:text-yellow-500 transition-colors">
                        <Bookmark className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2 flex-shrink-0 text-gray-500" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Briefcase className="h-4 w-4 mr-2 flex-shrink-0 text-gray-500" />
                        <span>{job.type}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <DollarSign className="h-4 w-4 mr-2 flex-shrink-0 text-gray-500" />
                        <span>{job.salary || 'Competitive salary'}</span>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                      <span className="text-xs text-gray-400">Posted {moment(job.postedAt).fromNow()}</span>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate(`/jobs/${job._id}`)}
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center"
                      >
                        View Details <ArrowRight className="h-4 w-4 ml-1" />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Globe className="h-6 w-6 mr-2 text-blue-400" />
                CareerConnect
              </h3>
              <p className="text-gray-400 mb-4">
                Connecting talent with opportunity across the globe.
              </p>
              <div className="flex space-x-4">
                {['Twitter', 'Facebook', 'LinkedIn', 'Instagram'].map((social) => (
                  <a key={social} href="#" className="text-gray-400 hover:text-white transition-colors">
                    <span className="sr-only">{social}</span>
                    <div className="h-6 w-6 bg-gray-700 rounded-full flex items-center justify-center">
                      {social.charAt(0)}
                    </div>
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-gray-300">For Candidates</h4>
              <ul className="space-y-3">
                {[
                  { name: "Browse Jobs", link: "/jobs" },
                  { name: "Browse Internships", link: "/internships" },
                  { name: "Create Profile", link: "/profile" },
                  { name: "Career Resources", link: "/resources" }
                ].map((item) => (
                  <li key={item.name}>
                    <Link to={item.link} className="text-gray-400 hover:text-white transition-colors">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-gray-300">For Employers</h4>
              <ul className="space-y-3">
                {[
                  { name: "Post a Job", link: "/post-job" },
                  { name: "Post an Internship", link: "/post-internship" },
                  { name: "Browse Candidates", link: "/candidates" },
                  { name: "Pricing Plans", link: "/pricing" }
                ].map((item) => (
                  <li key={item.name}>
                    <Link to={item.link} className="text-gray-400 hover:text-white transition-colors">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-gray-300">Company</h4>
              <ul className="space-y-3">
                {[
                  { name: "About Us", link: "/about" },
                  { name: "Careers", link: "/careers" },
                  { name: "Contact", link: "/contact" },
                  { name: "Privacy Policy", link: "/privacy" }
                ].map((item) => (
                  <li key={item.name}>
                    <Link to={item.link} className="text-gray-400 hover:text-white transition-colors">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} CareerConnect. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link to="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">
                Terms of Service
              </Link>
              <Link to="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link to="/cookies" className="text-gray-400 hover:text-white text-sm transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default UserPage;