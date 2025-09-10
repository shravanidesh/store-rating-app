import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    backgroundColor: '#2563eb',
    color: 'white'
  };

  const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    margin: '0 1rem'
  };

  return (
    <nav style={navStyle}>
      <Link to="/" style={{...linkStyle, fontSize: '1.5rem', fontWeight: 'bold'}}>
        Store Rating System
      </Link>
      
      <div>
        {user ? (
          <>
            <span>Welcome, {user.name} ({user.role})</span>
            {user.role === 'System Administrator' && (
              <Link to="/admin" style={linkStyle}>Dashboard</Link>
            )}
            {user.role === 'Store Owner' && (
              <Link to="/my-stores" style={linkStyle}>My Stores</Link>
            )}
            <Link to="/stores" style={linkStyle}>Stores</Link>
            <button onClick={handleLogout} style={{
              marginLeft: '1rem',
              padding: '0.5rem',
              backgroundColor: 'transparent',
              border: '1px solid white',
              color: 'white',
              cursor: 'pointer'
            }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={linkStyle}>Login</Link>
            <Link to="/register" style={linkStyle}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;