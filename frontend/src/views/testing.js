import React, { useEffect, useState } from "react";

const ProjectPage = () => {
  const [projectId, setProjectId] = useState(null);

  useEffect(() => {
    const storedProjectId = sessionStorage.getItem('projectId');
    if (storedProjectId) {
      setProjectId(storedProjectId);
      // Fetch the project details using the projectId if needed
    }
  }, []);

  return (
    <div>
      <h1>Project Details</h1>
      {projectId ? (
        <p>Project ID: {projectId}</p>
      ) : (
        <p>No project selected.</p>
      )}
    </div>
  );
};

export default ProjectPage;
