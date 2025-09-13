import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardBody, CardTitle, Row, Col, Button, Modal, ModalHeader, ModalBody, ModalFooter, FormGroup, Label, Input } from "reactstrap";
import { Link } from "react-router-dom";
import Axios from 'axios'; 
import { ButtonColorContext } from "contexts/ButtonColorContext";

let projectId;

const FirstPage = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editedProject, setEditedProject] = useState(null);
  const [projects, setProjects] = useState([]);
  const [confirmDeleteModalOpen, setConfirmDeleteModalOpen] = useState(false);
  const [projectToDeleteId, setProjectToDeleteId] = useState(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await Axios.get("http://localhost:8080/api/projets/all");
      setProjects(response.data);
    } catch (error) {
      console.error("Error fetching projects:", error);
    }
  };

  const toggleModal = () => {
    setModalOpen(!modalOpen);
  };

  const handleEditProject = (projectId) => {
    const projectToEdit = projects.find(project => project.id === projectId);
    setEditedProject(projectToEdit);
    toggleModal();
  };

  const handleUpdateProject = async () => {
    try {
      await Axios.put(`http://localhost:8080/api/projets/update/${editedProject.id}`, editedProject);
      fetchProjects();
      toggleModal();
    } catch (error) {
      console.error("Error updating project:", error);
    }
  };

  const handleConfirmDeleteProject = async () => {
    try {
      await Axios.delete(`http://localhost:8080/api/projets/delete/${projectToDeleteId}`);
      fetchProjects();
      setConfirmDeleteModalOpen(false);
    } catch (error) {
      console.error("Error deleting project:", error);
    }
  };
  const handleViewProject = (project) => {
    projectId = project.id; 
    localStorage.setItem("projetID",projectId)
  };
  const renderProjectCard = (project) => {
    return (
      <ButtonColorContext.Consumer>
        {({ color, changeColor }) => (
          <Col md="4" key={project.id} className="mb-4">
            <Card className="shadow">
              <CardHeader className="bg-primary text-white py-3 d-flex justify-content-between align-items-center">
                <CardTitle tag="h6" className="mb-0 d-flex align-items-center">
                  <i className="tim-icons icon-zoom-split mr-2" style={{ fontSize: '24px' }} />
                  <span style={{ fontSize: '20px', fontWeight: 'bold' }}>{project.nomProjet}</span>
                </CardTitle>
              </CardHeader>
              <CardBody>
                {project.type === 'Kanban' ? (
                  <div className="mb-4">
                    <p className="text-primary mb-1">Type:</p>
                    <p className="text-muted">{project.type}</p>
                  </div>
                ) : (
                  project.membres.map((membre, index) => (
                    <div key={index} className="mb-4">
                      {membre.role === 'scrum_master' ? (
                        <React.Fragment>
                          <p className="text-primary mb-1">Scrum Master:</p>
                          <p className="text-muted">{membre.email}</p>
                        </React.Fragment>
                      ) : null}
                    </div>
                  ))
                )}
                <div className="d-flex justify-content-between align-items-center">
                  <Button color={color} className="btn-round d-flex align-items-center" onClick={() => handleEditProject(project.id)}>
                    <i className="tim-icons icon-pencil" />
                  </Button>
                  <Link to="/admin/dashboardAdmin">
                    <Button color={color} className="btn-round d-flex align-items-center"onClick={() => handleViewProject(project,project.id)}
                    >
                      <i className="far fa-eye mr-2" />
                    </Button>
                  </Link>
                  <Button color={color} className="btn-round d-flex align-items-center" onClick={() => { setProjectToDeleteId(project.id); setConfirmDeleteModalOpen(true); }}>
                    <i className="tim-icons icon-trash-simple" />
                  </Button>
                </div>
              </CardBody>
            </Card>
          </Col>
        )}
      </ButtonColorContext.Consumer>
    );
  };
  

  return (
    <React.Fragment>
      <div className="content align-items-center">
        <Row>
          {projects.map((project) => renderProjectCard(project))}
        </Row>
        <Modal isOpen={modalOpen} toggle={toggleModal}>
          <ModalHeader toggle={toggleModal}>Modifiez votre projet</ModalHeader>
          <ModalBody>
            <FormGroup>
              <Label for="projectName">Nom du projet</Label>
              <Input
                type="text"
                name="projectName"
                id="projectName"
                placeholder="Project Name"
                value={editedProject ? editedProject.nomProjet : ''}
                onChange={(e) => setEditedProject({ ...editedProject, nomProjet: e.target.value })}
                style={{ color: 'black' }}
              />
            </FormGroup>

          </ModalBody>
          <ModalFooter>
            <Button color="primary" onClick={handleUpdateProject}>Enregistrer</Button>{' '}
            <Button color="secondary" onClick={toggleModal}>Annuler</Button>
          </ModalFooter>
        </Modal>
        <Modal isOpen={confirmDeleteModalOpen} toggle={() => setConfirmDeleteModalOpen(!confirmDeleteModalOpen)}>
          <ModalHeader toggle={() => setConfirmDeleteModalOpen(!confirmDeleteModalOpen)}>Confirmation de suppression</ModalHeader>
          <ModalBody>
            Êtes-vous sûr de vouloir supprimer ce projet ?
          </ModalBody>
          <ModalFooter>
            <Button color="warning" onClick={() => { handleConfirmDeleteProject(); setConfirmDeleteModalOpen(false); }}>Supprimer</Button>{' '}
            <Button color="secondary" onClick={() => setConfirmDeleteModalOpen(false)}>Annuler</Button>
          </ModalFooter>
        </Modal>
      </div>
    </React.Fragment>
  );
}

export default FirstPage;
export { projectId };

