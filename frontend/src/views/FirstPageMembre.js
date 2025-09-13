import React, { useState, useEffect, useCallback } from "react";
import { Card, CardHeader, CardBody, CardTitle, Row, Col, Button } from "reactstrap";
import { useLocation, useNavigate } from "react-router-dom";
import Axios from 'axios';
import FixedPlugin2 from "components/FixedPlugin/FixedPlugin2.js";
import { ButtonColorContext } from "contexts/ButtonColorContext";
import '@fortawesome/fontawesome-free/css/all.min.css';


import { UserEmailProvider } from "../contexts/UserEmailContext";


let projectId;

const FirstPageMembre = () => {
  const location = useLocation();
  const navigate = useNavigate();


  const [projects, setProjects] = useState([]);
  const [userEmail,setUserEmail] = useState('');

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const email = searchParams.get("email");
    setUserEmail(email);
  }, [location, setUserEmail]);

  const fetchProjectsByEmail = useCallback(async () => {
    try {
      if (userEmail) { // Vérifiez si userEmail est défini
        const response = await Axios.get(`http://localhost:8080/api/projets/membre/${userEmail}`);
        console.log('Fetched Projects:', response.data);
        setProjects(response.data);
      }
    } catch (error) {
      console.error("Error fetching projects by email", error);
    }
  }, [userEmail]);

  useEffect(() => {
    fetchProjectsByEmail();
  }, [fetchProjectsByEmail]);

 const handleViewProject = (project, userRole) => {
  let path;
  projectId = project.id; 
  console.log("Project ID:", projectId);
  if (userRole === 'scrum_master') {
    path = `/ScrumMaster/dashboard/${projectId}`;
  } else if (userRole === 'member_scrum') {
    path = `/membre/dashboard/${projectId}`;
  } else {
    path = `/MembreKanban/dashboard/${projectId}`;
  }
  console.log("Navigation path:", path);
  localStorage.setItem("projetID",projectId)
  navigate(path, { state: { userEmail: userEmail } });
};

  const renderProjectCard = (project) => {
    const userMembre = project.membres.find(membre => membre.email === userEmail);
    const userRole = userMembre ? userMembre.role : 'inconnu';
if(userEmail){console.log(userEmail)}
    return (
      <ButtonColorContext.Consumer key={project.id}>
        {({ color, changeColor }) => (
          <React.Fragment>
            <UserEmailProvider>
              <Col md="4" className="mb-4">
                <Card className="shadow-lg border-0" style={{ borderRadius: '10px', overflow: 'hidden' }}>
                  <CardHeader className="bg-primary text-white py-3 d-flex justify-content-between align-items-center" style={{ borderRadius: '10px 10px 0 0' }}>
                    <CardTitle tag="h6" className="mb-0 d-flex align-items-center" style={{ fontSize: '20px', fontWeight: 'bold', color: '#ffffff' }}>
                      <i className="fas fa-project-diagram mr-2 icon-color-change" style={{ fontSize: '26px' }} />
                      <span style={{ textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)', letterSpacing: '1px' }}>
                        Nom : {project.nomProjet}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardBody className="p-4" style={{ backgroundColor: '#f8f9fa' }}>
                    <div className="mb-4">
                      <p className="text-primary mb-1" style={{ fontWeight: '600', fontSize: '14px' }}>Type:</p>
                      <p className="text-muted" style={{ fontSize: '16px' }}>{project.type}</p>
                    </div>
                    <div className="mb-4">
                      <p className="text-primary mb-1" style={{ fontWeight: '600', fontSize: '14px' }}>Role:</p>
                      <p className="text-muted" style={{ fontSize: '16px' }}>{userRole}</p>
                    </div>
                    <div className="d-flex justify-content-center align-items-center">
                      <Button
                        color={color}
                        className="btn-round d-flex align-items-center"
                        onClick={() => handleViewProject(project, userRole, project.id)}
                        style={{ fontWeight: '2000', fontSize: '14px', padding: '15px 40px', transition: 'all 0.3s ease' }}
                      >
                        <i className="far fa-eye mr-2 icon-color-change" style={{ fontSize: '18px' }} />
                        Voir
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              </Col>
            </UserEmailProvider>
            <FixedPlugin2 color={color} handleBgClick={changeColor} />
          </React.Fragment>
        )}
      </ButtonColorContext.Consumer>
    );
  };

  return (
    <Row>
      {projects.length > 0 ? (
        projects.map(renderProjectCard)
      ) : (
        <Col>
          <p className="text-center mt-3">Aucun projet trouvé pour cet utilisateur</p>
        </Col>
      )}
    </Row>
  );
};

export default FirstPageMembre;
export { projectId };
