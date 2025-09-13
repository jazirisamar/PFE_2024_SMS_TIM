import React, { createContext, useState } from 'react';

const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const [adminId, setAdminId] = useState(null);

  const login = (id) => {
    setAdminId(id);
  };

  const logout = () => {
    setAdminId(null);
  };

  return (
    <AdminContext.Provider value={{ adminId, login, logout }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = React.useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};