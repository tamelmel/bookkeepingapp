import React,  { useState } from 'react';
import './login.css';
import PropTypes from 'prop-types';
import { useNavigate } from "react-router-dom";

async function loginUser(credentials) {
 const response = await fetch('https://localhost:8087/api/auth/signin', {
   method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(credentials)
  });

  if (!response.ok) {
    throw new Error(`Login failed: ${response.statusText}`);
  }

  const data = await response.json();
  return data;
}


export default function Login({ setToken }) {
  console.log('inside Login function 1');
  const [username, setUserName] = useState();
  const [password, setPassword] = useState();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  console.log('inside Login function 2');

  const handleSubmit = async e => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    console.log('inside Login function 3');
    try {

        const response = await loginUser({
        username,
        password
        });

        console.log('Login successful -- response:', response);
        console.log('Login successful -- response -- JWT:', response.jwt);
        setToken(response.jwt);
        console.log('inside Login function 4');
    } catch (error) {
            console.error('Login failed:', error.response ? error.response.data : error.message);
            setError('Invalid username or password.');
    }finally {
      setLoading(false);
    }
    console.log('inside Login function 5');
    //navigate("/preferences");
  }


  return(
    <div className="login-wrapper">
      <h1>Please Log In</h1>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <label>
          <p>Username</p>
          <input type="text" onChange={e => setUserName(e.target.value)}  disabled={loading}/>
        </label>
        <label>
          <p>Password</p>
          <input type="password" onChange={e => setPassword(e.target.value)}  disabled={loading}/>
        </label>
        <div>
           <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Submit'}
          </button>
        </div>
      </form>
    </div>
  )
}

Login.propTypes = {
  setToken: PropTypes.func.isRequired
}