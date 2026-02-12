import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiService from '../services/api.service';
import './Auth.css';

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [dataSource, setDataSource] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await apiService.auth.login(formData);
      const { data, source } = response;
      
      setDataSource(source);
      
      if (data.token || source === 'seed') {
        const token = data.token || 'seed-token-' + Date.now();
        localStorage.setItem('token', token);
        
        const userData = {
          id: data.id || data.userId,
          email: data.email || formData.email,
          fullName: data.fullName || data.name || 'User',
          role: data.role || 'JOB_SEEKER',
        };
        
        onLogin(userData);
        navigate('/dashboard');
      } else {
        setError('Invalid credentials');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Login to JobPortal</h2>
        
        {dataSource && (
          <div className={`alert ${dataSource === 'api' ? 'alert-success' : 'alert-info'}`}>
            {dataSource === 'api' ? '✓ Connected to API' : 'ℹ Using demo data (API unavailable)'}
          </div>
        )}
        
        {error && <div className="alert alert-error">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="john.doe@example.com"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="auth-footer">
          <p>Don't have an account? <a href="/register">Sign up</a></p>
        </div>
        
        <div className="demo-credentials">
          <p><strong>Demo Credentials:</strong></p>
          <p>Email: john.doe@example.com | Password: password123</p>
          <p>Email: jane.smith@example.com | Password: password123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
