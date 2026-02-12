import { useState, useEffect } from 'react';
import apiService from '../../services/api.service';
import './Admin.css';

const AdminApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const jobsRes = await apiService.jobs.getAll();
      const allApplications = [];
      
      for (const job of jobsRes.data.slice(0, 10)) {
        try {
          const appsRes = await apiService.applications.getByJob(job.id);
          allApplications.push(...appsRes.data.map(app => ({ ...app, jobTitle: job.title })));
        } catch (error) {
          console.error(`Error fetching applications for job ${job.id}:`, error);
        }
      }
      
      setApplications(allApplications);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await apiService.applications.updateStatus(id, status);
      setApplications(applications.map(a => a.id === id ? { ...a, status } : a));
      alert('Application status updated successfully');
    } catch (error) {
      alert('Failed to update application status');
    }
  };

  return (
    <div className="admin-page">
      <div className="container">
        <h1 className="page-title">Manage Applications</h1>

        {loading ? (
          <p>Loading applications...</p>
        ) : (
          <div className="card">
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Job</th>
                    <th>Applicant ID</th>
                    <th>Applied Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((app) => (
                    <tr key={app.id}>
                      <td>{app.id}</td>
                      <td>{app.jobTitle || `Job ${app.jobId}`}</td>
                      <td>{app.applicantId}</td>
                      <td>{new Date(app.appliedDate).toLocaleDateString()}</td>
                      <td>
                        <span className={`badge badge-${app.status === 'SHORTLISTED' ? 'success' : 'primary'}`}>
                          {app.status}
                        </span>
                      </td>
                      <td>
                        <select
                          className="form-control form-control-sm"
                          value={app.status}
                          onChange={(e) => handleUpdateStatus(app.id, e.target.value)}
                        >
                          <option value="APPLIED">Applied</option>
                          <option value="SHORTLISTED">Shortlisted</option>
                          <option value="REJECTED">Rejected</option>
                          <option value="HIRED">Hired</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminApplications;
