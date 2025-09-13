// ProjectContext.js
import React, { createContext, useState, useContext } from 'react';

const ProjectContext = createContext();

export const useProjectContext = () => useContext(ProjectContext);

export const ProjectProvider = ({ children }) => {
  const [projectId, setProjectId] = useState(null);

  const setSelectedProjectId = (id) => {
    setProjectId(id);
  };

  return (
    <ProjectContext.Provider value={{ projectId, setSelectedProjectId }}>
      {children}
    </ProjectContext.Provider>
  );
};
