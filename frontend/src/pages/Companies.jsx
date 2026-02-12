import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiService from '../services/api.service';
import './Companies.css';

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const response = await apiService.companies.getAll();
      setCompanies(response.data);
    } catch (error) {
      console.error('Error fetching companies:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCompanies = companies.filter((company) =>
    company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    company.industry?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="companies-page">
      <div className="container">
        <h1 className="page-title">Browse Companies</h1>

        <div className="search-section">
          <input
            type="text"
            className="form-control"
            placeholder="Search companies by name or industry..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {loading ? (
          <p>Loading companies...</p>
        ) : (
          <div className="companies-grid">
            {filteredCompanies.map((company) => (
              <div key={company.id} className="company-card-large">
                <div className="company-logo-large">
                  {company.logo ? (
                    <img src={company.logo} alt={company.name} />
                  ) : (
                    <div className="company-placeholder">🏢</div>
                  )}
                </div>
                <div className="company-content">
                  <h3>{company.name}</h3>
                  <p className="company-industry">{company.industry}</p>
                  <p className="company-description">{company.description}</p>
                  <div className="company-meta">
                    <span>📍 {company.location}</span>
                    <span>👥 {company.size}</span>
                  </div>
                  <Link to={`/companies/${company.id}`} className="btn btn-primary btn-sm">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Companies;
