import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://127.0.0.1:5000/auth/login',
        { username, password },
        { withCredentials: true }
      );
      setUser(username);
      navigate('/home');
    } catch (err) {
      alert('Invalid login');
    }
  };

  return (
    // <div>
    //   <h2>Login</h2>
    //   <form onSubmit={handleLogin}>
    //     <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
    //     <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" />
    //     <button type="submit">Login</button>
    //   </form>
    //   <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
    // </div>

    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">Login to Your Account</h2>
        <form onSubmit={handleLogin} className="login-form">
          <input
            className="login-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            required
          />
          <input
            className="login-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            required
          />
          <button className="login-button" type="submit">Login</button>
        </form>
        <p className="login-signup-link">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
