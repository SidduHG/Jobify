import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Home, Briefcase, FileText, Building, Search, Bell, Bookmark, ChevronDown,
} from 'lucide-react';
import axios from 'axios';

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;

        const response = await axios.get('http://localhost:5000/api/users/current', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (response.data.success) {
          setUser(response.data.user);
        } else {
          console.error('User fetch failed:', response.data.message);
        }
      } catch (err) {
        console.error('Error fetching user data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <nav className="bg-white shadow-sm py-4 px-6 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left: Logo + Links */}
        <div className="flex items-center space-x-8">
          <h1 className="text-xl font-bold text-blue-600">CareerConnect</h1>
          <div className="hidden md:flex space-x-6">
            <Link to="/" className="text-blue-600 hover:text-blue-500 font-medium flex items-center">
              <Home className="h-4 w-4 mr-1" /> Home
            </Link>
            <Link to="/internships" className="text-gray-600 hover:text-blue-500 font-medium flex items-center">
              <Briefcase className="h-4 w-4 mr-1" /> Internships
            </Link>
            <Link to="/jobs" className="text-gray-600 hover:text-blue-500 font-medium flex items-center">
              <FileText className="h-4 w-4 mr-1" /> Jobs
            </Link>
            <Link to="/companies" className="text-gray-600 hover:text-blue-500 font-medium flex items-center">
              <Building className="h-4 w-4 mr-1" /> Companies
            </Link>
          </div>
        </div>

        {/* Right: Search + Icons + User */}
        <div className="flex items-center space-x-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search internships or jobs..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 w-64"
            />
          </div>

          <button className="p-2 text-gray-600 hover:text-blue-500 relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500"></span>
          </button>

          <button className="p-2 text-gray-600 hover:text-blue-500">
            <Bookmark className="h-5 w-5" />
          </button>

          {/* Avatar & Dropdown */}
          {loading ? (
            <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse"></div>
          ) : user ? (
            <div className="relative">
              <button onClick={toggleDropdown} className="flex items-center space-x-2">
                {user.avatar ? (
                  <img src={user.avatar} alt="User" className="w-8 h-8 rounded-full" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-medium">
                    {getInitials(user.name)}
                  </div>
                )}
                <span className="hidden md:inline text-sm font-medium">
                  {user.name?.split(' ')[0]}
                </span>
                <ChevronDown className={`h-4 w-4 text-gray-500 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                  <div className="px-4 py-2 border-b border-gray-200">
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                  <Link to="/profile" className="block px-4 py-2 text-sm hover:bg-gray-100">
                    Profile
                  </Link>
                  <Link to="/applied-jobs" className="block px-4 py-2 text-sm hover:bg-gray-100">
                    Applied Jobs
                  </Link>
                  <Link to="/update-profile" className="block px-4 py-2 text-sm hover:bg-gray-100">
                    Update Profile
                  </Link>
                  <Link to="/" className="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 border-t border-gray-200">
                    Logout
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="text-sm font-medium text-blue-600">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
