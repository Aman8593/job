import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiService from '../services/api.service';
import './Applications.css';

const Applications = ({ user }) => {
  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState({});
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    fetchApplications();
  }, [user]);

  const fetchApplications = async () => {
    try {
      const response = await apiService.applications.getByUser(user.id);
      setApplications(response.data);

      const jobIds = [...new Set(response.data.map(app => app.jobId))];
      const jobsData = {};
      
      for (const jobId of jobIds) {
        try {
          const jobRes = await apiService.jobs.getById(jobId);
          jobsData[jobId] = jobRes.data;
        } catch (error) {
          console.error(`Error fetching job ${jobId}:`, error);
        }
      }
      
      setJobs(jobsData);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredApplications = applications.filter(app => 
    filter === 'ALL' || app.status === filter
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'APPLIED': return 'primary';
      case 'SHORTLISTED': return 'success';
      case 'REJECTED': return 'danger';
      case 'HIRED': return 'success';
      default: return 'primary';
    }
  };

  return (
    <div className="applications-page">
      <div className="container">
        <h1 className="page-title">My Applications</h1>

        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === 'ALL' ? 'active' : ''}`}
            onClick={() => setFilter('ALL')}
          >
            All ({applications.length})
          </button>
          <button
            className={`filter-tab ${filter === 'APPLIED' ? 'active' : ''}`}
            onClick={() => setFilter('APPLIED')}
          >
            Applied ({applications.filter(a => a.status === 'APPLIED').length})
          </button>
          <button
            className={`filter-tab ${filter === 'SHORTLISTED' ? 'active' : ''}`}
            onClick={() => setFilter('SHORTLISTED')}
          >
            Shortlisted ({applications.filter(a => a.status === 'SHORTLISTED').length})
          </button>
          <button
            className={`filter-tab ${filter === 'REJECTED' ? 'active' : ''}`}
            onClick={() => setFilter('REJECTED')}
          >
            Rejected ({applications.filter(a => a.status === 'REJECTED').length})
          </button>
        </div>

        {loading ? (
          <p>Loading applications...</p>
        ) : filteredApplications.length === 0 ? (
          <div className="no-applications">
            <p>No applications found.</p>
            <Link to="/jobs" className="btn btn-primary">Browse Jobs</Link>
          </div>
        ) : (
          <div className="applications-list">
            {filteredApplications.map((app) => {
              const job = jobs[app.jobId];
              return (
                <div key={app.id} className="application-card">
                  <div className="application-header">
                    <div>
                      <h3>{job?.title || `Job ID: ${app.jobId}`}</h3>
                      {job && (
                        <p className="application-meta">
                          {job.location} • {job.jobType} • {job.workMode}
                        </p>
                      )}
                    </div>
                    <span className={`badge badge-${getStatusColor(app.status)}`}>
                      {app.status}
                    </span>
                  </div>

                  <div className="application-details">
                    <div className="detail-item">
                      <span className="detail-label">Applied Date:</span>
                      <span>{new Date(app.appliedDate).toLocaleDateString()}</span>
                    </div>
                    {app.resume && (
                      <div className="detail-item">
                        <span className="detail-label">Resume:</span>
                        <a href={app.resume} target="_blank" rel="noopener noreferrer">
                          View Resume
                        </a>
                      </div>
                    )}
                  </div>

                  {app.coverLetter && (
                    <div className="cover-letter">
                      <strong>Cover Letter:</strong>
                      <p>{app.coverLetter}</p>
                    </div>
                  )}

                  {job && (
                    <Link to={`/jobs/${job.id}`} className="btn btn-secondary btn-sm">
                      View Job Details
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Applications;
