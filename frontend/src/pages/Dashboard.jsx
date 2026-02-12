import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiService from '../services/api.service';
import './Dashboard.css';

const Dashboard = ({ user }) => {
  const [stats, setStats] = useState(null);
  const [recentJobs, setRecentJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      const [jobsRes, appsRes, notifsRes] = await Promise.all([
        apiService.jobs.getAll(),
        user ? apiService.applications.getByUser(user.id) : Promise.resolve({ data: [] }),
        user ? apiService.notifications.getUnread() : Promise.resolve({ data: [] }),
      ]);

      setRecentJobs(jobsRes.data.slice(0, 5));
      setApplications(appsRes.data);
      setNotifications(notifsRes.data);
      
      setStats({
        totalApplications: appsRes.data.length,
        activeApplications: appsRes.data.filter(a => a.status === 'APPLIED').length,
        shortlisted: appsRes.data.filter(a => a.status === 'SHORTLISTED').length,
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container" style={{ padding: '40px 20px' }}>Loading...</div>;
  }

  return (
    <div className="dashboard-page">
      <div className="container">
        <h1 className="page-title">Welcome back, {user.fullName}!</h1>

        <div className="dashboard-stats">
          <div className="stat-card">
            <h3>{stats?.totalApplications || 0}</h3>
            <p>Total Applications</p>
          </div>
          <div className="stat-card">
            <h3>{stats?.activeApplications || 0}</h3>
            <p>Active Applications</p>
          </div>
          <div className="stat-card">
            <h3>{stats?.shortlisted || 0}</h3>
            <p>Shortlisted</p>
          </div>
          <div className="stat-card">
            <h3>{notifications.length}</h3>
            <p>Unread Notifications</p>
          </div>
        </div>

        <div className="dashboard-content">
          <div className="dashboard-main">
            <div className="card">
              <h2>Recent Job Postings</h2>
              <div className="jobs-list-simple">
                {recentJobs.map((job) => (
                  <div key={job.id} className="job-item-simple">
                    <div>
                      <h4>{job.title}</h4>
                      <p>{job.location} • {job.jobType}</p>
                    </div>
                    <Link to={`/jobs/${job.id}`} className="btn btn-secondary btn-sm">
                      View
                    </Link>
                  </div>
                ))}
              </div>
              <Link to="/jobs" className="btn btn-primary mt-2">Browse All Jobs</Link>
            </div>

            <div className="card mt-2">
              <h2>My Applications</h2>
              {applications.length === 0 ? (
                <p>You haven't applied to any jobs yet.</p>
              ) : (
                <div className="applications-list-simple">
                  {applications.slice(0, 5).map((app) => (
                    <div key={app.id} className="application-item-simple">
                      <div>
                        <h4>Job ID: {app.jobId}</h4>
                        <p>Applied: {new Date(app.appliedDate).toLocaleDateString()}</p>
                      </div>
                      <span className={`badge badge-${app.status === 'SHORTLISTED' ? 'success' : 'primary'}`}>
                        {app.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              <Link to="/applications" className="btn btn-primary mt-2">View All Applications</Link>
            </div>
          </div>

          <div className="dashboard-sidebar">
            <div className="card">
              <h3>Notifications</h3>
              {notifications.length === 0 ? (
                <p>No new notifications</p>
              ) : (
                <div className="notifications-list">
                  {notifications.map((notif) => (
                    <div key={notif.id} className="notification-item">
                      <h4>{notif.title}</h4>
                      <p>{notif.message}</p>
                      <span className="notification-time">
                        {new Date(notif.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="card mt-2">
              <h3>Quick Actions</h3>
              <div className="quick-actions">
                <Link to="/profile" className="btn btn-secondary btn-block">
                  Edit Profile
                </Link>
                <Link to="/jobs" className="btn btn-secondary btn-block">
                  Browse Jobs
                </Link>
                <Link to="/applications" className="btn btn-secondary btn-block">
                  My Applications
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
