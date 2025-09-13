
//import { Card, CardHeader, CardBody, CardTitle, Row, Col, Button, Modal, ModalHeader, ModalBody, ModalFooter, FormGroup, Label, Input } from "reactstrap";
import { Link, } from "react-router-dom";

//import { ButtonColorContext } from "contexts/ButtonColorContext";
import React, { useState, useEffect, useCallback } from "react";
import { Card, CardHeader, CardBody, CardTitle, Row, Col, Button, Modal, ModalHeader, ModalBody, ModalFooter, FormGroup, Label, Input, InputGroupAddon, InputGroupText } from "reactstrap";

import Axios from 'axios';
import { useAdmin } from '../contexts/AdminContext';
import { useLocation, useNavigate } from "react-router-dom";



const FirstPageAdmin = () => {
  
  const location = useLocation(); 
  const navigate = useNavigate();
  const { adminId } = useAdmin();
  const [modalOpen, setModalOpen] = useState(false);
  const [editedProject, setEditedProject] = useState(null);
  const [projects, setProjects] = useState([]);
 const fetchProjects = useCallback(async () => {
    try {
      if (adminId) {
        const response = await Axios.get(`http://localhost:8080/api/admin/projects/${adminId}`);
        setProjects(response.data);
      }
    } catch (error) {
      console.error("Error fetching projects:", error);
    }
  }, [adminId]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const toggleModal = () => {
    setModalOpen(!modalOpen);
  };

  const handleEditProject = (projectId) => {
    const projectToEdit = projects.find(project => project.id === projectId);
    setEditedProject(projectToEdit);
    toggleModal();
  };
  const handleView = (projectType,projectId) => {
    sessionStorage.setItem('projectId', projectId);
    if (projectType === 'Kanban') {
      navigate(`/admin/dashboardAdmin`);
    //navigate(`/testin`);
    }
    if (projectType === 'Scrum') {
      navigate(`/admin/dashboardAdmin`);
    }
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

  const handleDeleteProject = async (projectId) => {
    try {
      await Axios.delete(`http://localhost:8080/api/projets/delete/${projectId}`);
      fetchProjects();
    } catch (error) {
      console.error("Error deleting project:", error);
    }
  };

  const renderProjectCard = (project) => {
    return (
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
              project.membres && Array.isArray(project.membres) ? (
                project.membres.map((membre, index) => (
                  <div key={index} className="mb-4">
                    <p className="text-primary mb-1">{index === 0 ? 'Scrum Master' : 'Membre'}:</p>
                    <p className="text-muted">{membre.mail}</p>
                  </div>
                ))
              ) : (
                <p className="text-muted">No members found</p>
              )
            )}
            <div className="mb-4">
              <p className="text-primary mb-1">Clé :</p>
              <p className="text-muted">{project.cleProjet}</p>
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <Button color="primary" className="btn-round d-flex align-items-center" onClick={() => handleEditProject(project.id)}>
                <i className="tim-icons icon-pencil" />
              </Button>
             
              <Button 
                color="primary" 
                className="btn-round d-flex align-items-center" 
                onClick={() => handleView(project.type ,project.id)}
              >
                <i className="far fa-eye mr-2" />
                View
              </Button>
              <Button color="warning" className="btn-round d-flex align-items-center" onClick={() => handleDeleteProject(project.id)}>
                <i className="tim-icons icon-trash-simple" />
              </Button>
            </div>
          </CardBody>
        </Card>
      </Col>
    );
  };

  return (
    <div className="content align-items-center">
      <Row>
        {projects.length > 0 ? (
          projects.map((project) => renderProjectCard(project))
        ) : (
          <p>No projects found</p>
        )}
      </Row>
      <Modal isOpen={modalOpen} toggle={toggleModal}>
        <ModalHeader toggle={toggleModal}>Edit Project</ModalHeader>
        <ModalBody>
          <FormGroup>
            <Label for="projectName">Project Name</Label>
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
          <FormGroup>
            <Label for="projectKey">Project Key</Label>
            <div className="input-group">
              <Input
                name="projectKey"
                placeholder="Enter Project Code (3 uppercase letters)"
                type="text"
                value={editedProject ? editedProject.cleProjet : ''}
                onChange={(e) => setEditedProject({ ...editedProject, cleProjet: e.target.value.toUpperCase() })}
                style={{ color: 'black' }}
              />
              <InputGroupAddon addonType="append">
                <InputGroupText className="bg-primary text-white d-flex justify-content-center align-items-center">ABC</InputGroupText>
              </InputGroupAddon>
            </div>
          </FormGroup>
        </ModalBody>
        <ModalFooter>
          <Button color="primary" onClick={handleUpdateProject}>Save</Button>{' '}
          <Button color="secondary" onClick={toggleModal}>Cancel</Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}

export default FirstPageAdmin;
