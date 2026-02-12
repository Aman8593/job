import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import apiService from '../services/api.service';
import './Jobs.css';

const Jobs = () => {
  const [searchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchKeyword, setSearchKeyword] = useState(searchParams.get('search') || '');
  const [filters, setFilters] = useState({
    jobType: '',
    workMode: '',
    location: '',
  });

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const response = searchKeyword
        ? await apiService.jobs.search(searchKeyword)
        : await apiService.jobs.getAll();
      
      setJobs(response.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const filteredJobs = jobs.filter((job) => {
    if (filters.jobType && job.jobType !== filters.jobType) return false;
    if (filters.workMode && job.workMode !== filters.workMode) return false;
    if (filters.location && !job.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="jobs-page">
      <div className="container">
        <h1 className="page-title">Browse Jobs</h1>

        <div className="search-section">
          <form onSubmit={handleSearch} className="search-form-inline">
            <input
              type="text"
              className="form-control"
              placeholder="Search by title, skills, or company..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Search</button>
          </form>
        </div>

        <div className="jobs-content">
          <aside className="filters-sidebar">
            <h3>Filters</h3>
            
            <div className="filter-group">
              <label className="form-label">Job Type</label>
              <select
                name="jobType"
                className="form-control"
                value={filters.jobType}
                onChange={handleFilterChange}
              >
                <option value="">All Types</option>
                <option value="FULL_TIME">Full Time</option>
                <option value="PART_TIME">Part Time</option>
                <option value="CONTRACT">Contract</option>
                <option value="INTERNSHIP">Internship</option>
              </select>
            </div>

            <div className="filter-group">
              <label className="form-label">Work Mode</label>
              <select
                name="workMode"
                className="form-control"
                value={filters.workMode}
                onChange={handleFilterChange}
              >
                <option value="">All Modes</option>
                <option value="REMOTE">Remote</option>
                <option value="HYBRID">Hybrid</option>
                <option value="ONSITE">On-site</option>
              </select>
            </div>

            <div className="filter-group">
              <label className="form-label">Location</label>
              <input
                type="text"
                name="location"
                className="form-control"
                placeholder="Enter location"
                value={filters.location}
                onChange={handleFilterChange}
              />
            </div>

            <button
              className="btn btn-secondary btn-block"
              onClick={() => setFilters({ jobType: '', workMode: '', location: '' })}
            >
              Clear Filters
            </button>
          </aside>

          <div className="jobs-list">
            {loading ? (
              <p>Loading jobs...</p>
            ) : filteredJobs.length === 0 ? (
              <div className="no-results">
                <p>No jobs found matching your criteria.</p>
              </div>
            ) : (
              <>
                <p className="results-count">{filteredJobs.length} jobs found</p>
                <div className="jobs-grid">
                  {filteredJobs.map((job) => (
                    <div key={job.id} className="job-card">
                      <div className="job-header">
                        <h3>{job.title}</h3>
                        <span className={`badge badge-${job.status === 'ACTIVE' ? 'success' : 'warning'}`}>
                          {job.status}
                        </span>
                      </div>
                      
                      <p className="job-description">{job.description.substring(0, 150)}...</p>
                      
                      <div className="job-details">
                        <span>📍 {job.location}</span>
                        <span>💼 {job.experience}+ years</span>
                        <span>💰 {job.minSalary} - {job.maxSalary}</span>
                      </div>
                      
                      <div className="job-tags">
                        <span className="badge badge-primary">{job.jobType}</span>
                        <span className="badge badge-success">{job.workMode}</span>
                      </div>
                      
                      {job.keySkills && (
                        <div className="job-skills">
                          {job.keySkills.split(',').slice(0, 3).map((skill, idx) => (
                            <span key={idx} className="skill-tag">{skill.trim()}</span>
                          ))}
                        </div>
                      )}
                      
                      <Link to={`/jobs/${job.id}`} className="btn btn-primary btn-sm btn-block mt-2">
                        View Details & Apply
                      </Link>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;
