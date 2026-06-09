import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ theme, onToggleTheme }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="topbar">
      <Link to={user ? '/feed' : '/login'} className="brand">
        <span className="brand-mark">
          <span className="brand-symbol">N</span>
        </span>
        <span>
          Nexora
          <span className="brand-subtitle">Original career network</span>
        </span>
      </Link>

      <div className="nav-links">
        <button onClick={onToggleTheme} className="theme-toggle" type="button">
          {theme === 'light' ? 'Dark' : 'Light'} mode
        </button>
        {user ? (
          <>
            <Link to="/feed" className="nav-link">Feed</Link>
            <Link to={`/profile/${user._id}`} className="nav-link">My profile</Link>
            <button onClick={handleLogout} className="ghost-button">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="primary-button">Join now</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
