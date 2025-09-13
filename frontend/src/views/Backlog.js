import React, { useState, useEffect } from 'react';
import {
  Card,
  CardHeader,
  CardBody,
  CardTitle,
  Row,
  Col,
  Collapse,
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  FormGroup,
  Label,
  Input,
} from 'reactstrap';
import { FaEdit, FaTrash, FaPlus, FaCaretDown, FaCaretRight } from 'react-icons/fa';
import axios from 'axios';

import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';






function Backlog() {
  const { projectId } = useParams();
  const [openSprintId, setOpenSprintId] = useState(localStorage.getItem('startedSprintId'));
  const [openEpicId, setOpenEpicId] = useState(null);
  const [sprintModalOpen, setSprintModalOpen] = useState(false);
  const [epicModalOpen, setEpicModalOpen] = useState(false);
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [sprints, setSprints] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [epics, setEpics] = useState({});
  const navigate = useNavigate();
  const [redirectToTable, setRedirectToTable] = useState(false);
  const [editSprintModalOpen, setEditSprintModalOpen] = useState(false);
  const [editEpicModalOpen, setEditEpicModalOpen] = useState(false);
  const [sprintToEdit, setSprintToEdit] = useState({});
  const [epicToEdit, setEpicToEdit] = useState({});
  const [itemToDeleteId, setItemToDeleteId] = useState(null);
  const [deleteConfirmationModalOpen, setDeleteConfirmationModalOpen] = useState(false);




  const [projectMembers, setProjectMembers] = useState([]);
  const [ticket, setTicket] = useState({
    description: '',
    type: 'story',
    assignedTo: '',
    dateDebut: '',
    dateFin: '',
    priority: 'Normal',
    status: '',
    epicId: '',
  });
  const [newSprint, setNewSprint] = useState({
    nomSprint: '',
    dateDebut: '',
    dateFin: '',
    objective: '',
  });
  const [newEpic, setNewEpic] = useState({
    description: '',
    sprintId: '',
  });

  useEffect(() => {
    fetchSprints();
  }, [projectId]);

  useEffect(() => {
    if (openSprintId) {
      fetchEpics(openSprintId);
    }
  }, [openSprintId]);

  useEffect(() => {
    if (openEpicId) {
      fetchTickets(openEpicId);
    }
  }, [openEpicId]);

  const fetchSprints = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/projets/${projectId}/sprints`);
      if (Array.isArray(response.data)) {
        setSprints(response.data);
      } else {
        console.error("Data fetched is not an array:", response.data);
      }
    } catch (error) {
      console.error("Erreur lors de la récupération des sprints !", error);
    }
  };


  const fetchEpics = async (sprintId) => {
    try {
      const response = await axios.get(`http://localhost:8080/api/sprints/sprints/${sprintId}`);
      setEpics((prevEpics) => ({ ...prevEpics, [sprintId]: response.data }));
    } catch (error) {
      console.error("Erreur lors de la récupération des Epics pour le sprint ID", sprintId, "!", error);
    }
  };

  const fetchProjectMembers = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/projets/membres/${projectId}`);
      console.log("Project members:", response.data);
      setProjectMembers(response.data);
    } catch (error) {
      console.error("Erreur lors de la récupération des membres du projet !", error);
    }
  };

  useEffect(() => {
    fetchProjectMembers();
  }, [projectId]);

  const addSprint = async () => {
    try {
      await axios.post(`http://localhost:8080/api/projets/${projectId}/sprints`, newSprint);
      fetchSprints();
      toggleSprintModal();
      toast.success('Sprint ajouté avec succès !');

    } catch (error) {
      console.error("Erreur lors de l'ajout du sprint !", error);
      toast.error('Erreur lors de l\'ajout du sprint !');

    }
  };

  const fetchTickets = async (epicId) => {
    try {
      const response = await axios.get(`http://localhost:8080/api/epics/epics/${epicId}`);
      setTickets((prevTickets) => ({ ...prevTickets, [epicId]: response.data }));

    } catch (error) {
      console.error("Erreur lors de la récupération des tickets pour l'épic ID", epicId, "!", error);
    }
  };

  const addEpic = async () => {
    try {
      await axios.post(`http://localhost:8080/api/sprints/${newEpic.sprintId}`, newEpic);
      fetchEpics(newEpic.sprintId);
      toggleEpicModal();
      toast.success('Epic ajoutée avec succès !');

    } catch (error) {
      console.error("Erreur lors de l'ajout de l'Epic !", error);
      toast.error('Erreur lors de l\'ajout de l\'Epic !');

    }
  };

  const addTicket = async () => {
    if (!ticket.epicId) {
      console.error("Epic ID is required to add a ticket.");
      return;
    }

    try {
      const response = await axios.post(`http://localhost:8080/api/epics/${ticket.epicId}`, ticket);
      fetchTickets(ticket.epicId);
      toggleModal();
      resetTicketForm();
      toast.success('Ticket ajouté avec succès !');

      console.log('Ticket ajouté avec succès :', response.data);
    } catch (error) {
      console.error("Erreur lors de l'ajout du ticket !", ticket.epicId, error);
      toast.error('Erreur lors de l\'ajout du ticket !');

    }
  };

  const resetTicketForm = () => {
    setTicket({
      description: '',
      type: 'story',
      assignedTo: '',
      dateDebut: '',
      dateFin: '',
      priority: 'Normal',
      epicId: '',
    });
  };


  const startSprint = async (sprintId) => {
    try {
      fetchEpics(sprintId);
      const ticketsData = [];
      const epicsResponse = await axios.get(`http://localhost:8080/api/sprints/sprints/${sprintId}`);
      const epics = epicsResponse.data;

      for (const epic of epics) {
        const ticketsResponse = await axios.get(`http://localhost:8080/api/epics/epics/${epic.idEpic}`);
        ticketsData.push(...ticketsResponse.data);
      }

      setTickets(ticketsData);
      localStorage.setItem('startedSprintId', sprintId); // Save the started sprint ID to localStorage
      navigate(`/ScrumMaster/tables/${projectId}`, { state: { tickets: ticketsData } });
    } catch (error) {
      console.error("Erreur lors de la récupération des tickets pour le sprint ID", sprintId, "!", error);
    }
  };


  useEffect(() => {
    if (redirectToTable && openSprintId) {
      navigate(`/ScrumMaster/tables/${projectId}`, { state: { tickets: tickets[openSprintId] } });
    }
  }, [tickets, redirectToTable, openSprintId, navigate]);




  const handleEpicChangeDescription = (e) => {
    const { name, value } = e.target;
    setNewEpic((prevEpic) => ({
      ...prevEpic,
      [name]: value,
    }));
  };

  const toggleSprint = (sprintId) => {
    setOpenSprintId((prevId) => (prevId === sprintId ? null : sprintId));
    setOpenEpicId(null);
  };


  const toggleEpic = (epicId, e) => {
    e.preventDefault();
    setOpenEpicId((prevId) => (prevId === epicId ? null : epicId));
  };

  const toggleModal = () => {
    if (openSprintId) {
      setModalOpen(!modalOpen);
      if (!modalOpen) resetTicketForm();
    } else {
      alert("Please select a sprint first.");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setTicket((prevTicket) => ({
      ...prevTicket,
      [name]: value,
    }));
  };

  const handleSprintChange = (e) => {
    const { name, value } = e.target;
    setNewSprint((prevSprint) => ({
      ...prevSprint,
      [name]: value,
    }));
  };

  const handleEpicChange = (e) => {
    const { name, value } = e.target;
    setNewEpic((prevEpic) => ({
      ...prevEpic,
      [name]: value,
    }));
  };

  const handleEpicSelect = (e) => {
    const { name, value } = e.target;

    setTicket((prevTicket) => ({
      ...prevTicket,
      [name]: value,
    }));
  };

  const toggleSprintModal = () => {
    setSprintModalOpen(!sprintModalOpen);
  };

  const toggleEpicModal = () => {
    setEpicModalOpen(!epicModalOpen);
  };

  const toggleTicketModal = () => {
    setTicketModalOpen(!ticketModalOpen);
  };
  // Modification et suppression des sprints
  const toggleEditSprintModal = (sprint) => {
    setSprintToEdit(sprint);
    setEditSprintModalOpen(!editSprintModalOpen);
  };

  const handleEditSprintChange = (e) => {
    const { name, value } = e.target;
    setSprintToEdit((prevSprint) => ({
      ...prevSprint,
      [name]: value,
    }));
  };

  const saveEditedSprint = async () => {
    try {
      await axios.put(`http://localhost:8080/api/sprints/${sprintToEdit.idSprint}`, sprintToEdit);
      fetchSprints();
      setEditSprintModalOpen(false);
      toast.success('Sprint modifié avec succès !');
    } catch (error) {
      console.error("Erreur lors de la modification du sprint !", error);
      toast.error('Erreur lors de la modification du sprint !');
    }
  };
  const getNextSprintId = (sprints, currentSprintId) => {
    const currentSprintIndex = sprints.findIndex((sprint) => sprint.idSprint === currentSprintId);
    return sprints[currentSprintIndex + 1]?.idSprint || null;
  };
  const deleteSprint = async (sprintId) => {
    try {
      // Find the next sprint ID
      const nextSprintId = getNextSprintId(sprints, sprintId);

      await axios.delete(`http://localhost:8080/api/sprints/${sprintId}`);

      // Fetch the epics and tickets of the next sprint
      if (nextSprintId) {
        fetchEpics(nextSprintId);
        fetchTickets(nextSprintId);
      }

      fetchSprints();
      toast.success('Sprint supprimé avec succès !');
    } catch (error) {
      console.error("Erreur lors de la suppression du sprint !", error);
      toast.error('Erreur lors de la suppression du sprint !');
    }
  };

  // Modification et suppression des épiques
  const toggleEditEpicModal = (epic) => {
    setEpicToEdit(epic);
    setEditEpicModalOpen(!editEpicModalOpen);
  };

  const handleEditEpicChange = (e) => {
    const { name, value } = e.target;
    setEpicToEdit((prevEpic) => ({
      ...prevEpic,
      [name]: value,
    }));
  };

  const saveEditedEpic = async () => {
    try {
      await axios.put(`http://localhost:8080/api/epics/${epicToEdit.idEpic}`, epicToEdit);
      fetchEpics(epicToEdit.sprintId);
      setEditEpicModalOpen(false);
      toast.success('Épic modifiée avec succès !');
    } catch (error) {
      console.error("Erreur lors de la modification de l'épic !", error);
      toast.error('Erreur lors de la modification de l\'épic !');
    }
  };

  const deleteEpic = async (epicId) => {
    try {
      await axios.delete(`http://localhost:8080/api/epics/${epicId}`);
      fetchEpics(openSprintId);
      toast.success('Épic supprimée avec succès !');
    } catch (error) {
      console.error("Erreur lors de la suppression de l'épic !", error);
      toast.error('Erreur lors de la suppression de l\'épic !');
    }
  };
  const deleteTicket = async (ticketId) => {
    try {
      await axios.delete(`http://localhost:8080/api/tickets/${ticketId}`);

      fetchTickets(openEpicId);
      console.log("l'id du ticket est :", ticketId);
      toast.success('Ticket supprimé avec succès !');
    } catch (error) {
      console.error("Erreur lors de la suppression du ticket !", error);
      toast.error('Erreur lors de la suppression du ticket !');
    }
  };




  const randomColor = () => {
    const colors = ['#FF5733', '#33FF57', '#3357FF', '#FF33A8', '#FFC133'];
    return colors[Math.floor(Math.random() * colors.length)];
  };
  // Fonction pour ouvrir le modal de confirmation
  const toggleDeleteConfirmationModal = (itemId) => {
    setItemToDeleteId(itemId);
    setDeleteConfirmationModalOpen(!deleteConfirmationModalOpen);
  };

  // Fonction pour supprimer l'élément
  const handleDeleteConfirmation = async () => {
    // Vérifiez quel type d'élément est en cours de suppression (sprint ou epic)
    if (itemToDeleteId.startsWith("sprint")) {
      // Supprimer le sprint
      const sprintId = itemToDeleteId.replace("sprint-", "");
      await deleteSprint(sprintId);
    } else if (itemToDeleteId.startsWith("epic")) {
      // Supprimer l'épi(c
      const epicId = itemToDeleteId.replace("epic-", "");
      await deleteEpic(epicId);
    } else if (itemToDeleteId.startsWith("ticket")) {
      const ticketId = itemToDeleteId.replace("ticket-", "");
      await deleteTicket(ticketId);
    }
    setDeleteConfirmationModalOpen(false);
  };

  // Modifier les fonctions de suppression pour utiliser le modal de confirmation
  const handleSprintDelete = (sprintId) => {
    toggleDeleteConfirmationModal(`sprint-${sprintId}`);
  };

  const handleEpicDelete = (epicId) => {
    toggleDeleteConfirmationModal(`epic-${epicId}`);
  };
  const handleTicketDelete = (ticketId) => {
    toggleDeleteConfirmationModal(`ticket-${ticketId}`);
    setItemToDeleteId(`ticket-${ticketId}`); // Définir l'ID du ticket à supprimer
  };

  return (
    <div className="content">
      <ToastContainer />

      <Row className="mt-4">
        <Col md="12">
          <Card>
            <CardHeader className="backlog-header d-flex justify-content-between align-items-center bg-primary text-white">
              <h2 className="m-0">Backlog</h2>
              <div>
                <Button color="primary" className="me-2" onClick={toggleSprintModal}>
                  Ajouter un Sprint
                </Button>
                <Button color="primary" onClick={toggleEpicModal}>
                  Créer une Epic
                </Button>
              </div>
            </CardHeader>
            <CardBody>
              {sprints.map((sprint) => (
                <Card key={sprint.idSprint} className="mt-3 shadow-sm">
                  <CardHeader
                    onClick={() => toggleSprint(sprint.idSprint)}
                    className="text-white"
                    style={{ cursor: 'pointer', backgroundColor: randomColor() }}
                  >
                    <div className="d-flex justify-content-between align-items-center">
                      <h4>{sprint.nomSprint}</h4>
                      <div>
                        <Button color="primary" size="sm" className="me-2" onClick={() => toggleEditSprintModal(sprint)}>
                          <FaEdit />
                        </Button>
                        <Button color="danger" size="sm" className="me-2" onClick={() => handleSprintDelete(sprint.idSprint)}>
                          <FaTrash />
                        </Button>
                        <FaCaretDown />
                      </div>
                    </div>
                  </CardHeader>
                  <Collapse isOpen={openSprintId === sprint.idSprint}>
                    <CardBody>
                      <CardTitle className="d-flex justify-content-between align-items-center">
                        <span>Objectif : {sprint.objective}</span>
                        <span>Date de debut : {new Date(sprint.dateDebut).toLocaleDateString()}</span>
                        <span>Date de fin : {new Date(sprint.dateFin).toLocaleDateString()}</span>


                        <div>
                          <Button color="primary" size="sm" onClick={() => startSprint(sprint.idSprint)}>
                            Démarrer le Sprint
                          </Button>
                        </div>
                      </CardTitle>
                      <div>
                        {epics[sprint.idSprint] &&
                          epics[sprint.idSprint].map((epic) => (
                            <Card key={epic.idEpic} className="mt-2 shadow-sm">
                              <CardHeader
                                onClick={(e) => toggleEpic(epic.idEpic, e)}
                                className="bg-light text-dark"
                                style={{ cursor: 'pointer' }}
                              >
                                <div className="d-flex justify-content-between align-items-center">
                                  <h5>{epic.description}</h5>
                                  <div>
                                    <Button color="primary" size="sm" className="me-2" onClick={() => toggleEditEpicModal(epic)}>
                                      <FaEdit />
                                    </Button>
                                    <Button color="danger" size="sm" className="me-2" onClick={() => handleEpicDelete(epic.idEpic)}>
                                      <FaTrash />
                                    </Button>
                                    <FaCaretRight />
                                  </div>
                                </div>
                              </CardHeader>
                              <Collapse isOpen={openEpicId === epic.idEpic}>
                                <CardBody>
                                  {tickets[epic.idEpic] &&
                                    tickets[epic.idEpic].map((ticket) => (
                                      <Card key={ticket.idTicket} className="mt-2 shadow-sm">
                                        <CardBody className="d-flex justify-content-between align-items-center">
                                          <div>
                                            <h5 className="m-0">{ticket.description}</h5>
                                            <div>Type: {ticket.type}</div>
                                            <div>Statut: {ticket.status}</div>
                                            <div>Assigné à: {ticket.assignedTo}</div>
                                            <div>Priorité: {ticket.priority}</div>
                                            <div>Date de début: {new Date(ticket.dateDebut).toLocaleDateString()}</div>
                                            <div>Date de fin: {new Date(ticket.dateFin).toLocaleDateString()}</div>
                                          </div>
                                          <div className="d-flex align-items-start" style={{ marginBottom: "100px" }}>
                                            <Button color="danger" size="sm" onClick={() => handleTicketDelete(ticket.id)}>
                                              <FaTrash />
                                            </Button>

                                          </div>
                                        </CardBody>
                                      </Card>
                                    ))}

                                  <Button color="primary" size="sm" onClick={toggleModal} className="mt-2">
                                    <FaPlus /> Ajouter un Ticket
                                  </Button>
                                </CardBody>
                              </Collapse>
                            </Card>
                          ))}
                      </div>
                    </CardBody>
                  </Collapse>
                </Card>
              ))}
            </CardBody>
          </Card>
        </Col>
      </Row>

      {/* Modal for Adding Sprint */}
      <Modal isOpen={sprintModalOpen} toggle={toggleSprintModal}>
        <ModalHeader toggle={toggleSprintModal}>Ajouter un Sprint</ModalHeader>
        <ModalBody>
          <FormGroup>
            <Label for="nomSprint">Nom du Sprint</Label>
            <Input type="text" id="nomSprint" name="nomSprint" value={newSprint.nomSprint} onChange={handleSprintChange} style={{ color: "black" }} required />
          </FormGroup>
          <FormGroup>
            <Label for="dateDebut">Date de début</Label>
            <Input type="date" id="dateDebut" name="dateDebut" value={newSprint.dateDebut} onChange={handleSprintChange} style={{ color: "black" }} required />
          </FormGroup>
          <FormGroup>
            <Label for="dateFin">Date de fin</Label>
            <Input type="date" id="dateFin" name="dateFin" value={newSprint.dateFin} onChange={handleSprintChange} style={{ color: "black" }} required />
          </FormGroup>
          <FormGroup>
            <Label for="objective">Objectif</Label>
            <Input type="text" id="objective" name="objective" value={newSprint.objective} onChange={handleSprintChange} style={{ color: "black" }} required />
          </FormGroup>
        </ModalBody>
        <ModalFooter>
          <Button color="primary" onClick={addSprint}>Ajouter</Button>
          <Button color="secondary" onClick={toggleSprintModal}>Annuler</Button>
        </ModalFooter>
      </Modal>

      {/* Modal for Adding Epic */}
      <Modal isOpen={epicModalOpen} toggle={toggleEpicModal}>
        <ModalHeader toggle={toggleEpicModal}>Ajouter une Epic</ModalHeader>
        <ModalBody>
          <FormGroup>
            <Label for="description">Description</Label>
            <Input type="text" id="description" name="description" value={newEpic.description} onChange={handleEpicChangeDescription} style={{ color: "black" }} required />
          </FormGroup>
          <FormGroup>
            <Label for="sprintId">Sprint</Label>
            <Input type="select" id="sprintId" name="sprintId" value={newEpic.sprintId} onChange={handleEpicChange} style={{ color: "black" }} required>
              <option value="">Sélectionner un sprint</option>
              {sprints.map((sprint) => (
                <option key={sprint.idSprint} value={sprint.idSprint}>{sprint.nomSprint}</option>
              ))}
            </Input>
          </FormGroup>
        </ModalBody>
        <ModalFooter>
          <Button color="primary" onClick={addEpic}>Ajouter</Button>
          <Button color="secondary" onClick={toggleEpicModal}>Annuler</Button>
        </ModalFooter>
      </Modal>

      {/* Modal for Adding Ticket */}
      <Modal isOpen={modalOpen} toggle={toggleModal} centered className="modal-dialog-centered" style={{ top: "-30%" }}>
        <ModalHeader toggle={toggleModal}>Ajouter un Ticket</ModalHeader>
        <ModalBody>
          <FormGroup>
            <Label for="description">Description</Label>
            <Input type="text" id="description" name="description" value={ticket.description} onChange={handleInputChange} style={{ color: "black" }} required />
          </FormGroup>
          <FormGroup>
            <FormGroup>
              <Label for="status">statut</Label>
              <Input type="select" name="status" id="status" style={{ color: "black" }} value={ticket.status} onChange={handleInputChange} required>
                <option value="ToDo">à faire</option>
                <option value="InProgress">En cours </option>
                <option value="Done">Terminé</option>
              </Input>
            </FormGroup>
            <Label for="type">Type</Label>
            <Input type="select" id="type" name="type" value={ticket.type} onChange={handleInputChange} style={{ color: "black" }} required>
              <option value="story">Story</option>
              <option value="task">Task</option>
              <option value="bug">Bug</option>
            </Input>
          </FormGroup>
          <FormGroup>
            <Label for="assignedTo">Assigné à</Label>
            <Input type="select" id="assignedTo" name="assignedTo" value={ticket.assignedTo} onChange={handleInputChange} style={{ color: "black" }} required>
              <option value="">Sélectionner un membre</option>
              {projectMembers.map((member) => (
                <option key={member.id} value={member.email}>{member.email}</option>
              ))}
            </Input>
          </FormGroup>
          <FormGroup>
            <Label for="dateDebut">Date de début</Label>
            <Input type="date" id="dateDebut" name="dateDebut" value={ticket.dateDebut} onChange={handleInputChange} style={{ color: "black" }} required />
          </FormGroup>
          <FormGroup>
            <Label for="dateFin">Date de fin</Label>
            <Input type="date" id="dateFin" name="dateFin" value={ticket.dateFin} onChange={handleInputChange} style={{ color: "black" }} required />
          </FormGroup>
          <FormGroup>
            <Label for="priority">Priorité</Label>
            <Input type="select" id="priority" name="priority" value={ticket.priority} onChange={handleInputChange} style={{ color: "black" }} required>
              <option value="Low">Low</option>
              <option value="Normal">Normal</option>
              <option value="High">High</option>
            </Input>
          </FormGroup>
          <FormGroup>
            <Label for="epicId">Epic</Label>
            <Input type="select" id="epicId" name="epicId" value={ticket.epicId} onChange={handleEpicSelect} style={{ color: "black" }} required>
              <option value="">Sélectionner une Epic</option>
              {openSprintId && epics[openSprintId] && epics[openSprintId].map((epic) => (
                <option key={epic.idEpic} value={epic.idEpic}>{epic.description}</option>
              ))}
            </Input>
          </FormGroup>
        </ModalBody>
        <ModalFooter>
          <Button color="primary" onClick={addTicket}>Ajouter</Button>
          <Button color="secondary" onClick={toggleModal}>Annuler</Button>
        </ModalFooter>
      </Modal>
      {/* Modal pour modifier une epic */}

      <Modal isOpen={editEpicModalOpen} toggle={toggleEditEpicModal}>
        <ModalHeader toggle={toggleEditEpicModal}>Modifier l'Epic</ModalHeader>
        <ModalBody>
          <FormGroup>
            <Label for="editDescription">Description</Label>
            <Input
              type="text"
              name="description"
              id="editDescription"
              value={epicToEdit.description}
              onChange={handleEditEpicChange}
              style={{ color: "black" }} required
            />
          </FormGroup>
          <FormGroup>
            <Label for="editSprintId">Sprint</Label>
            <Input
              type="select"
              name="sprintId"
              id="editSprintId"
              value={epicToEdit.sprintId}
              onChange={handleEditEpicChange}
              style={{ color: "black" }} required
            >
              <option value="">Sélectionner un sprint</option>
              {sprints.map((sprint) => (
                <option key={sprint.idSprint} value={sprint.idSprint}>
                  {sprint.nomSprint}
                </option>
              ))}
            </Input>
          </FormGroup>
        </ModalBody>
        <ModalFooter>
          <Button color="primary" onClick={saveEditedEpic}>Enregistrer</Button>{' '}
          <Button color="secondary" onClick={toggleEditEpicModal}>Annuler</Button>
        </ModalFooter>
      </Modal>
      {/* Modal pour modifier un sprint */}
      <Modal isOpen={editSprintModalOpen} toggle={toggleEditSprintModal}>
        <ModalHeader toggle={toggleEditSprintModal}>Modifier le Sprint</ModalHeader>
        <ModalBody>
          <FormGroup>
            <Label for="editNomSprint">Nom du Sprint</Label>
            <Input
              type="text"
              name="nomSprint"
              id="editNomSprint"
              value={sprintToEdit.nomSprint}
              onChange={handleEditSprintChange}
              style={{ color: "black" }} required
            />
          </FormGroup>
          <FormGroup>
            <Label for="editDateDebut">Date de Début</Label>
            <Input
              type="date"
              name="dateDebut"
              id="editDateDebut"
              value={sprintToEdit.dateDebut}
              onChange={handleEditSprintChange}
              style={{ color: "black" }} required
            />
          </FormGroup>
          <FormGroup>
            <Label for="editDateFin">Date de Fin</Label>
            <Input
              type="date"
              name="dateFin"
              id="editDateFin"
              value={sprintToEdit.dateFin}
              onChange={handleEditSprintChange}
              style={{ color: "black" }} required
            />
          </FormGroup>
          <FormGroup>
            <Label for="editObjective">Objectif</Label>
            <Input
              type="text"
              name="objective"
              id="editObjective"
              value={sprintToEdit.objective}
              onChange={handleEditSprintChange}
              style={{ color: "black" }} required

            />
          </FormGroup>
        </ModalBody>
        <ModalFooter>
          <Button color="primary" onClick={saveEditedSprint}>Enregistrer</Button>{' '}
          <Button color="secondary" onClick={toggleEditSprintModal}>Annuler</Button>
        </ModalFooter>
      </Modal>
      <Modal isOpen={deleteConfirmationModalOpen} toggle={toggleDeleteConfirmationModal}>
        <ModalHeader toggle={toggleDeleteConfirmationModal}>Confirmation de suppression</ModalHeader>
        <ModalBody>
          Êtes-vous sûr de vouloir supprimer cet élément ?
        </ModalBody>
        <ModalFooter>
          <Button color="danger" onClick={handleDeleteConfirmation}>Supprimer</Button>
          <Button color="secondary" onClick={toggleDeleteConfirmationModal}>Annuler</Button>
        </ModalFooter>
      </Modal>

    </div>
  );
}

export default Backlog;
