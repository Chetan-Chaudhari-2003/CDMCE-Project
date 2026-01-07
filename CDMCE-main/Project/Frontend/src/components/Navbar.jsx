import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

import './Navbar.css';

function Navbar() {
  const { user, setUser, checkAuth } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      // Make the logout request
      await axios.post('http://127.0.0.1:5000/auth/logout');
      setUser(null);               // Clear user state
      navigate('/');               // Redirect to login page
    } catch (error) {
      console.error(error.response?.data || error.message);
        navigate('/');     
    }
  };
  

  return (
    <nav className="navbar">
      <div className="left">
        <div className="navbar-logo">CDMCE</div>

        <div className="navbar-welcome">
          Welcome, <strong className='user'>{user}</strong>
        </div>
      </div>

      <div className="right">

        <button onClick={() => navigate('/home')} className="navbar-logout-button">Home</button>
        <button onClick={() => navigate('/influence')} className="navbar-logout-button">Influence</button>

        <button className="navbar-logout-button" onClick={handleLogout}>
          Logout
        </button>
      </div>

    </nav>
  );
}

export default Navbar;
