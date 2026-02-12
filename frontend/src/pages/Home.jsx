import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiService from '../services/api.service';
import './Home.css';

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [jobsRes, companiesRes] = await Promise.all([
        apiService.jobs.getAll(),
        apiService.companies.getAll(),
      ]);
      
      setJobs(jobsRes.data.slice(0, 6));
      setCompanies(companiesRes.data.slice(0, 4));
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchKeyword.trim()) {
      window.location.href = `/jobs?search=${searchKeyword}`;
    }
  };

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Find Your Dream Job Today</h1>
          <p className="hero-subtitle">Thousands of jobs in tech, business, and more</p>
          
          <form className="search-form" onSubmit={handleSearch}>
            <input
              type="text"
              className="search-input"
              placeholder="Search jobs by title, skills, or company..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-lg">
              Search Jobs
            </button>
          </form>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <h3>1000+</h3>
              <p>Active Jobs</p>
            </div>
            <div className="stat-card">
              <h3>500+</h3>
              <p>Companies</p>
            </div>
            <div className="stat-card">
              <h3>10K+</h3>
              <p>Job Seekers</p>
            </div>
            <div className="stat-card">
              <h3>5K+</h3>
              <p>Success Stories</p>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-jobs">
        <div className="container">
          <h2 className="section-title">Featured Jobs</h2>
          
          {loading ? (
            <p>Loading jobs...</p>
          ) : (
            <div className="grid grid-2">
              {jobs.map((job) => (
                <div key={job.id} className="job-card">
                  <h3>{job.title}</h3>
                  <p className="job-company">Company ID: {job.companyId}</p>
                  <p className="job-location">📍 {job.location}</p>
                  <p className="job-salary">💰 {job.minSalary} - {job.maxSalary}</p>
                  <div className="job-tags">
                    <span className="badge badge-primary">{job.jobType}</span>
                    <span className="badge badge-success">{job.workMode}</span>
                  </div>
                  <Link to={`/jobs/${job.id}`} className="btn btn-secondary btn-sm mt-2">
                    View Details
                  </Link>
                </div>
              ))}
            </div>
          )}
          
          <div className="text-center mt-3">
            <Link to="/jobs" className="btn btn-primary">View All Jobs</Link>
          </div>
        </div>
      </section>

      <section className="featured-companies">
        <div className="container">
          <h2 className="section-title">Top Companies</h2>
          
          <div className="grid grid-3">
            {companies.map((company) => (
              <div key={company.id} className="company-card">
                <div className="company-logo">
                  {company.logo ? (
                    <img src={company.logo} alt={company.name} />
                  ) : (
                    <div className="company-placeholder">🏢</div>
                  )}
                </div>
                <h3>{company.name}</h3>
                <p>{company.industry}</p>
                <p className="company-location">📍 {company.location}</p>
                <Link to={`/companies/${company.id}`} className="btn btn-secondary btn-sm">
                  View Company
                </Link>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-3">
            <Link to="/companies" className="btn btn-primary">View All Companies</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
