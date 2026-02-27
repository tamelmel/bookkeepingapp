import { useState } from 'react';
import { jwtDecode } from 'jwt-decode';

export default function useToken() {
  console.log('inside useToken function 1');
  const getToken = () => {
    const tokenString = localStorage.getItem('token');
    console.log('inside useToken function -- tokenString: ' + tokenString);
    if (!tokenString) {
      return null;
    }
    const userToken = JSON.parse(tokenString);
    console.log('inside useToken function -- userToken: ' + userToken);
    //return userToken?.token;

    if (!userToken) {
      return null;
    }

    // Decode the token to check expiration
    try {
      const decoded = jwtDecode(userToken);
      console.log('inside useToken function -- decoded: ' + decoded);
      const currentTime = Date.now() / 1000; // Convert to seconds
      console.log('inside useToken function -- currentTime: ' + currentTime);
      console.log('inside useToken function -- decoded.exp: ' + decoded.exp);
      // If token is expired, remove it and return null
      if (decoded.exp < currentTime) {
        console.log('inside useToken function -- token expired!');
        localStorage.removeItem('token');
        return null;
      }
      
      return userToken;
    } catch (error) {
      console.log('inside useToken function -- decoding error: ' + error);
      localStorage.removeItem('token');
      return null;
    }

    //return userToken;
  };

  const [token, setToken] = useState(getToken());

  const saveToken = userToken => {
    console.log('inside saveToken 1');
    localStorage.setItem('token', JSON.stringify(userToken));
    setToken(userToken);
  };

  const removeToken = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  return {
    setToken: saveToken,
    token,
    removeToken
  }

}