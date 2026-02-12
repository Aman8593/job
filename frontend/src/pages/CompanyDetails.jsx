import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import apiService from '../services/api.service';
import './CompanyDetails.css';

const CompanyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [company, setCompany] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompanyDetails();
  }, [id]);

  const fetchCompanyDetails = async () => {
    try {
      const [companyRes, jobsRes] = await Promise.all([
        apiService.companies.getById(id),
        apiService.jobs.getByCompany(id),
      ]);
      
      setCompany(companyRes.data);
      setJobs(jobsRes.data);
    } catch (error) {
      console.error('Error fetching company details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container" style={{ padding: '40px 20px' }}>Loading...</div>;
  }

  if (!company) {
    return <div className="container" style={{ padding: '40px 20px' }}>Company not found</div>;
  }

  return (
    <div className="company-details-page">
      <div className="container">
        <button onClick={() => navigate(-1)} className="btn btn-secondary mb-2">
          ← Back
        </button>

        <div className="company-header">
          <div className="company-logo-detail">
            {company.logo ? (
              <img src={company.logo} alt={company.name} />
            ) : (
              <div className="company-placeholder">🏢</div>
            )}
          </div>
          <div className="company-info-header">
            <h1>{company.name}</h1>
            <p className="company-industry">{company.industry}</p>
            <div className="company-meta-detail">
              <span>📍 {company.location}</span>
              <span>👥 {company.size} employees</span>
              {company.website && (
                <a href={company.website} target="_blank" rel="noopener noreferrer">
                  🌐 Visit Website
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="card mt-3">
          <h2>About {company.name}</h2>
          <p>{company.description}</p>
        </div>

        <div className="card mt-2">
          <h2>Open Positions ({jobs.length})</h2>
          {jobs.length === 0 ? (
            <p>No open positions at the moment.</p>
          ) : (
            <div className="jobs-grid">
              {jobs.map((job) => (
                <div key={job.id} className="job-card">
                  <h3>{job.title}</h3>
                  <p className="job-location">📍 {job.location}</p>
                  <p className="job-salary">💰 {job.minSalary} - {job.maxSalary}</p>
                  <div className="job-tags">
                    <span className="badge badge-primary">{job.jobType}</span>
                    <span className="badge badge-success">{job.workMode}</span>
                  </div>
                  <Link to={`/jobs/${job.id}`} className="btn btn-primary btn-sm mt-2">
                    View Details
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompanyDetails;
