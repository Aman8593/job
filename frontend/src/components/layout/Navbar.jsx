import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            <span className="brand-icon">💼</span>
            JobPortal
          </Link>

          <div className="navbar-menu">
            <Link to="/jobs" className="nav-link">Jobs</Link>
            <Link to="/companies" className="nav-link">Companies</Link>
            
            {user ? (
              <>
                <Link to="/dashboard" className="nav-link">Dashboard</Link>
                <Link to="/applications" className="nav-link">Applications</Link>
                {user.role === 'ADMIN' && (
                  <Link to="/admin" className="nav-link">Admin</Link>
                )}
                <Link to="/profile" className="nav-link">Profile</Link>
                <button onClick={onLogout} className="btn btn-secondary btn-sm">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
                <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
