import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import apiService from '../services/api.service';
import './JobDetails.css';

const JobDetails = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applicationData, setApplicationData] = useState({
    resume: '',
    coverLetter: '',
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchJobDetails();
  }, [id]);

  const fetchJobDetails = async () => {
    try {
      const jobRes = await apiService.jobs.getById(id);
      setJob(jobRes.data);
      
      if (jobRes.data.companyId) {
        const companyRes = await apiService.companies.getById(jobRes.data.companyId);
        setCompany(companyRes.data);
      }
    } catch (error) {
      console.error('Error fetching job details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (e) => {
    e.preventDefault();
    
    if (!user) {
      navigate('/login');
      return;
    }

    setApplying(true);
    setMessage({ type: '', text: '' });

    try {
      const application = {
        jobId: parseInt(id),
        applicantId: user.id,
        resume: applicationData.resume || 'https://example.com/resume.pdf',
        coverLetter: applicationData.coverLetter,
      };

      await apiService.applications.create(application);
      setMessage({ type: 'success', text: 'Application submitted successfully!' });
      setApplicationData({ resume: '', coverLetter: '' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to submit application. Please try again.' });
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return <div className="container" style={{ padding: '40px 20px' }}>Loading...</div>;
  }

  if (!job) {
    return <div className="container" style={{ padding: '40px 20px' }}>Job not found</div>;
  }

  return (
    <div className="job-details-page">
      <div className="container">
        <button onClick={() => navigate(-1)} className="btn btn-secondary mb-2">
          ← Back
        </button>

        <div className="job-details-content">
          <div className="job-main">
            <div className="card">
              <div className="job-header-detail">
                <div>
                  <h1>{job.title}</h1>
                  {company && <p className="company-name">{company.name}</p>}
                </div>
                <span className={`badge badge-${job.status === 'ACTIVE' ? 'success' : 'warning'}`}>
                  {job.status}
                </span>
              </div>

              <div className="job-meta">
                <div className="meta-item">
                  <span className="meta-label">📍 Location</span>
                  <span>{job.location}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">💼 Experience</span>
                  <span>{job.experience}+ years</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">💰 Salary</span>
                  <span>{job.minSalary} - {job.maxSalary}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">🏢 Work Mode</span>
                  <span>{job.workMode}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">⏰ Job Type</span>
                  <span>{job.jobType}</span>
                </div>
              </div>

              <div className="job-section">
                <h3>Job Description</h3>
                <p>{job.description}</p>
              </div>

              {job.keySkills && (
                <div className="job-section">
                  <h3>Required Skills</h3>
                  <div className="skills-list">
                    {job.keySkills.split(',').map((skill, idx) => (
                      <span key={idx} className="skill-badge">{skill.trim()}</span>
                    ))}
                  </div>
                </div>
              )}

              {company && (
                <div className="job-section">
                  <h3>About Company</h3>
                  <p>{company.description}</p>
                  <div className="company-info">
                    <span>Industry: {company.industry}</span>
                    <span>Size: {company.size}</span>
                    {company.website && (
                      <a href={company.website} target="_blank" rel="noopener noreferrer">
                        Visit Website →
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="job-sidebar">
            <div className="card">
              <h3>Apply for this Job</h3>
              
              {message.text && (
                <div className={`alert alert-${message.type === 'success' ? 'success' : 'error'}`}>
                  {message.text}
                </div>
              )}

              {user ? (
                <form onSubmit={handleApply}>
                  <div className="form-group">
                    <label className="form-label">Resume URL</label>
                    <input
                      type="url"
                      className="form-control"
                      placeholder="https://example.com/resume.pdf"
                      value={applicationData.resume}
                      onChange={(e) => setApplicationData({ ...applicationData, resume: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Cover Letter</label>
                    <textarea
                      className="form-control"
                      placeholder="Tell us why you're a great fit..."
                      value={applicationData.coverLetter}
                      onChange={(e) => setApplicationData({ ...applicationData, coverLetter: e.target.value })}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-block" disabled={applying}>
                    {applying ? 'Submitting...' : 'Submit Application'}
                  </button>
                </form>
              ) : (
                <div>
                  <p>Please login to apply for this job</p>
                  <button onClick={() => navigate('/login')} className="btn btn-primary btn-block">
                    Login to Apply
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
