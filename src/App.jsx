import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import Home from './pages/Home.jsx'
import Login from './components/auth/Login.jsx';
import Register from './components/auth/Register.jsx';
import UserPage from './pages/UserPage.jsx';
import JobPostForm from './components/jobs/JobPostForm.jsx';
import JobsList from './components/jobs/JobList.jsx';
import JobDetails from './components/jobs/JobDetail.jsx';
import AdminPage from './pages/AdminPage.jsx'; 
import ApplicationForm from './components/application/ApplicationForm.jsx'
import Profile from './components/profile/Profile.jsx'
import AppliedJobs from './components/profile/AppliedJobs.jsx';
import CreatedJobs from './components/profile/CreatedJobs.jsx';
import JobApplications from './components/profile/JobApplications.jsx';
import Jobs from './pages/Jobs.jsx'
function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/userpage' element={<UserPage />} />
        <Route path='/adminpage' element={<AdminPage />} />
        <Route path='/jobs' element={<Jobs />} />
        <Route path='/jobform' element={<JobPostForm />} />
        <Route path='/joblist' element={<JobsList />} />
        <Route path='/jobs/:id' element={<JobDetails />} />
        <Route path='/applyjob/:jobId' element={<ApplicationForm />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/applied-jobs' element={<AppliedJobs />} />
        <Route path='/created-jobs' element={<CreatedJobs />} />
        <Route path="/job-applications/:jobId" element={<JobApplications />} />
      </Routes>
    </Router>
  )
}

export default App
