import { useState, useEffect } from 'react';
import apiService from '../../services/api.service';
import './Admin.css';

const AdminJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await apiService.jobs.getAll();
      setJobs(response.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await apiService.jobs.updateStatus(id, status);
      setJobs(jobs.map(j => j.id === id ? { ...j, status } : j));
      alert('Job status updated successfully');
    } catch (error) {
      alert('Failed to update job status');
    }
  };

  const handleDeleteJob = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return;

    try {
      await apiService.jobs.delete(id);
      setJobs(jobs.filter(j => j.id !== id));
      alert('Job deleted successfully');
    } catch (error) {
      alert('Failed to delete job');
    }
  };

  const filteredJobs = jobs.filter(job =>
    job.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="admin-page">
      <div className="container">
        <h1 className="page-title">Manage Jobs</h1>

        <div className="search-section">
          <input
            type="text"
            className="form-control"
            placeholder="Search jobs by title or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {loading ? (
          <p>Loading jobs...</p>
        ) : (
          <div className="card">
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Location</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredJobs.map((job) => (
                    <tr key={job.id}>
                      <td>{job.id}</td>
                      <td>{job.title}</td>
                      <td>{job.location}</td>
                      <td>{job.jobType}</td>
                      <td>
                        <select
                          className="form-control form-control-sm"
                          value={job.status}
                          onChange={(e) => handleUpdateStatus(job.id, e.target.value)}
                        >
                          <option value="ACTIVE">Active</option>
                          <option value="CLOSED">Closed</option>
                          <option value="DRAFT">Draft</option>
                        </select>
                      </td>
                      <td>
                        <button
                          onClick={() => handleDeleteJob(job.id)}
                          className="btn btn-danger btn-sm"
                        >
                          Delete
                        </button>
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

export default AdminJobs;
