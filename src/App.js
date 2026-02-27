import React, { useState } from 'react';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Navbar from "./components/Navbar/NavBar";
import Dashboard from './components/Dashboard/Dashboard';
import Preferences from './components/Preferences/Preferences';
import Login from './components//Login/Login';
import ClientListPage from './components/Forms/Client/ClientList';
import AddClient from './components/Forms/Client/AddClient/AddClientForm';

import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import useToken from './components/Auth/useToken';
import { AuthProvider  } from './components/Auth/AuthContext';


function App() {
  
  const { token, setToken, removeToken} = useToken();
  console.log('inside App function -- token: ' + token);

  if(!token) {
    return <Login setToken={setToken} />
  }
  
  return (
     <AuthProvider>
      <div className="wrapper">
        <BrowserRouter>
          <Navbar removeToken={removeToken} />
          <Routes>
            <Route path="/login" element={<Login setToken={setToken} />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/preferences"
              element={
                <ProtectedRoute>
                  <Preferences />
                </ProtectedRoute>
              }
            />
            <Route path = "/client-list" element={
                <ProtectedRoute>
                  <ClientListPage />
                </ProtectedRoute>
              }
            />
          </Routes>
        </BrowserRouter>
      </div>
    </AuthProvider>
  );
}

export default App;