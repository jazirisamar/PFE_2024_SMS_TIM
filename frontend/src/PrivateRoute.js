import React from 'react';
import { Navigate } from 'react-router-dom';
const isAuthenticated = () => {
    return !!localStorage.getItem('userEmail');
  };
  
const PrivateRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/Login" replace />;
};

export default PrivateRoute;
