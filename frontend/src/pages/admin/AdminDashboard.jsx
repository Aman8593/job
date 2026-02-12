import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiService from '../../services/api.service';
import './Admin.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [reports, setReports] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, jobReportRes, appReportRes, userReportRes] = await Promise.all([
        apiService.admin.getDashboardStats(),
        apiService.admin.getReports.jobs(),
        apiService.admin.getReports.applications(),
        apiService.admin.getReports.users(),
      ]);

      setStats(statsRes.data);
      setReports({
        jobs: jobReportRes.data,
        applications: appReportRes.data,
        users: userReportRes.data,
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
    <div className="admin-page">
      <div className="container">
        <h1 className="page-title">Admin Dashboard</h1>

        <div className="admin-stats">
          <div className="stat-card">
            <h3>{stats?.totalUsers || 0}</h3>
            <p>Total Users</p>
            <Link to="/admin/users" className="stat-link">View All →</Link>
          </div>
          <div className="stat-card">
            <h3>{stats?.totalJobs || 0}</h3>
            <p>Total Jobs</p>
            <Link to="/admin/jobs" className="stat-link">View All →</Link>
          </div>
          <div className="stat-card">
            <h3>{stats?.activeJobs || 0}</h3>
            <p>Active Jobs</p>
          </div>
          <div className="stat-card">
            <h3>{stats?.totalApplications || 0}</h3>
            <p>Total Applications</p>
            <Link to="/admin/applications" className="stat-link">View All →</Link>
          </div>
          <div className="stat-card">
            <h3>{stats?.totalCompanies || 0}</h3>
            <p>Total Companies</p>
          </div>
        </div>

        <div className="admin-reports">
          <div className="card">
            <h2>Job Statistics</h2>
            <div className="report-grid">
              <div className="report-item">
                <span className="report-label">Active Jobs:</span>
                <span className="report-value">{reports?.jobs?.active || 0}</span>
              </div>
              <div className="report-item">
                <span className="report-label">Closed Jobs:</span>
                <span className="report-value">{reports?.jobs?.closed || 0}</span>
              </div>
              <div className="report-item">
                <span className="report-label">Draft Jobs:</span>
                <span className="report-value">{reports?.jobs?.draft || 0}</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h2>Application Statistics</h2>
            <div className="report-grid">
              <div className="report-item">
                <span className="report-label">Applied:</span>
                <span className="report-value">{reports?.applications?.applied || 0}</span>
              </div>
              <div className="report-item">
                <span className="report-label">Shortlisted:</span>
                <span className="report-value">{reports?.applications?.shortlisted || 0}</span>
              </div>
              <div className="report-item">
                <span className="report-label">Rejected:</span>
                <span className="report-value">{reports?.applications?.rejected || 0}</span>
              </div>
              <div className="report-item">
                <span className="report-label">Hired:</span>
                <span className="report-value">{reports?.applications?.hired || 0}</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h2>User Statistics</h2>
            <div className="report-grid">
              <div className="report-item">
                <span className="report-label">Job Seekers:</span>
                <span className="report-value">{reports?.users?.jobSeekers || 0}</span>
              </div>
              <div className="report-item">
                <span className="report-label">Employers:</span>
                <span className="report-value">{reports?.users?.employers || 0}</span>
              </div>
              <div className="report-item">
                <span className="report-label">Admins:</span>
                <span className="report-value">{reports?.users?.admins || 0}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="admin-actions">
          <Link to="/admin/users" className="btn btn-primary">Manage Users</Link>
          <Link to="/admin/jobs" className="btn btn-primary">Manage Jobs</Link>
          <Link to="/admin/applications" className="btn btn-primary">Manage Applications</Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
