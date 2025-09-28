import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Briefcase, FileText, Mail, Phone, Code,
  Award, GraduationCap, LogOut, Edit3
} from 'lucide-react';

const Profile = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    name: 'Alex Johnson',
    email: 'alex@example.com',
    phone: '+1 (555) 123-4567',
    skills: 'React, Node.js, UI/UX Design',
    experience: '5 years',
    education: 'MIT, Computer Science'
  });
  const [loading, setLoading] = useState(false);

  // Fetch user data (uncomment for real data)
  /*
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5000/api/users/current', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUserData(response.data.user);
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, []);
  */

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const handleNavigation = (type) => {
    navigate(`/${type}-jobs`);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="animate-spin h-12 w-12 border-4 border-blue-600 rounded-full border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-5xl rounded-xl shadow-lg flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left Side - Avatar and Info */}
        <div className="bg-gradient-to-b from-blue-600 to-indigo-600 text-white p-8 flex flex-col items-center lg:w-1/3">
          <div className="w-32 h-32 rounded-full bg-white border-4 border-white overflow-hidden mb-4 shadow-md flex items-center justify-center">
            <Edit3 className="h-10 w-10 text-blue-600" />
          </div>
          <h2 className="text-2xl font-semibold">{userData.name}</h2>
          <p className="text-blue-100">Senior UI/UX Designer</p>
          <button
            onClick={() => navigate('/update-profile')}
            className="mt-4 px-4 py-2 bg-white text-blue-600 rounded-full text-sm hover:bg-gray-100 transition"
          >
            Edit Profile
          </button>
        </div>

        {/* Right Side - Details */}
        <div className="p-6 lg:p-10 flex-1">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Profile Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ProfileItem icon={<Mail className="text-blue-600" />} label="Email" value={userData.email} />
            <ProfileItem icon={<Phone className="text-blue-600" />} label="Phone" value={userData.phone} />
            <ProfileItem icon={<Code className="text-blue-600" />} label="Skills" value={userData.skills} />
            <ProfileItem icon={<Award className="text-blue-600" />} label="Experience" value={userData.experience} />
            <ProfileItem icon={<GraduationCap className="text-blue-600" />} label="Education" value={userData.education} />
          </div>

          <div className="mt-8 space-y-4">
            <button
              onClick={() => handleNavigation('applied')}
              className="w-full flex items-center justify-between px-4 py-3 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200"
            >
              <span className="flex items-center gap-2"><Briefcase className="h-5 w-5" /> Applied Jobs</span>
              <span className="text-sm">→</span>
            </button>
            <button
              onClick={() => handleNavigation('created')}
              className="w-full flex items-center justify-between px-4 py-3 bg-green-100 text-green-700 rounded-lg hover:bg-green-200"
            >
              <span className="flex items-center gap-2"><FileText className="h-5 w-5" /> Posted Jobs</span>
              <span className="text-sm">→</span>
            </button>
          </div>

          <button
            onClick={handleLogout}
            className="w-full mt-6 flex items-center justify-center gap-2 px-4 py-3 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

// Reusable component for each profile detail
const ProfileItem = ({ icon, label, value }) => (
  <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition">
    <div className="p-2 bg-white rounded-full">{icon}</div>
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="font-medium text-gray-800">{value}</p>
    </div>
  </div>
);

export default Profile;
