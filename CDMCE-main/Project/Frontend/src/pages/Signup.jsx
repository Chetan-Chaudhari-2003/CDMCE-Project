import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

import './Signup.css';

function Signup() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://127.0.0.1:5000/auth/signup',
        { username, password },
        { withCredentials: true }
      );
      alert('Signup successful. Please login.');
      navigate('/');
    } catch (err) {
      alert('Signup failed');
    }
  };

  return (
    // <div>
    //   <h2>Sign Up</h2>
    //   <form onSubmit={handleSignup}>
    //     <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
    //     <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" />
    //     <button type="submit">Sign Up</button>
    //   </form>
    //   <p>Already have an account? <Link to="/">Login</Link></p>
    // </div>

    <div className="signup-container">
      <div className="signup-box">
        <h2 className="signup-title">Create an Account</h2>
        <form onSubmit={handleSignup} className="signup-form">
          <input
            className="signup-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            required
          />
          <input
            className="signup-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            required
          />
          <button className="signup-button" type="submit">Sign Up</button>
        </form>
        <p className="signup-login-link">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
