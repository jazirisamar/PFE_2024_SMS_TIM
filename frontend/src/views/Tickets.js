import React, { useState, useEffect } from "react";
import {
  Card,
  CardHeader,
  CardBody,
  CardTitle,
  Row,
  Col,
  FormGroup,
  Label,
  Input,
  Button,
} from "reactstrap";
import "./Ticket.css";
import axios from 'axios';
import { useParams } from 'react-router-dom';

function TicketList() {
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [comment, setComment] = useState("");
  const [ticketComments, setTicketComments] = useState({});
  const { projectId } = useParams();
  const [tickets, setTickets] = useState([]);
  const [projectMembers, setProjectMembers] = useState([]);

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

  const fetchTickets = async () => {
    console.log("projectId:", projectId);

    try {
      const response = await axios.get(`http://localhost:8080/api/projets/${projectId}/sprints`);
      const sprints = response.data;
      console.log("response data:", response.data);

      const ticketsData = [];
      for (const sprint of sprints) {
        const epicsResponse = await axios.get(`http://localhost:8080/api/sprints/sprints/${sprint.idSprint}`);
        const epics = epicsResponse.data;
        console.log("response data:", epicsResponse.data);

        for (const epic of epics) {
          const ticketsResponse = await axios.get(`http://localhost:8080/api/epics/epics/${epic.idEpic}`);
          const tickets = ticketsResponse.data;
          console.log("response data:", ticketsResponse.data);
          ticketsData.push(...tickets);
        }
      }
      setTickets(ticketsData);
    } catch (error) {
      console.error("Erreur lors de la récupération des tickets !", error);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, [projectId]);
  

  const updateTicket = async (e) => {
    e.preventDefault(); 
    try {
        const response = await axios.put(`http://localhost:8080/api/tickets/update/${selectedTicket.id}`, selectedTicket);
        console.log('Ticket mis à jour avec succès:', response.data);
        // Update the state with the updated ticket if needed
        setSelectedTicket(response.data);
        // Optionally, refresh the list of tickets
        fetchTickets();
        loadTicketComments(selectedTicket);

    } catch (error) {
        console.error("Erreur lors de la mise à jour du ticket:", error);
    }
  };

  const loadTicketComments = async (ticket) => {
    try {
      const response = await axios.get(`http://localhost:8080/api/tickets/${ticket.id}`);
      setTicketComments({
        [ticket.id]: response.data,
      });
    } catch (error) {
      console.error("Erreur lors de la récupération des commentaires:", error);
    }
  };
  
  const handleTicketClick = (ticket) => {
    setSelectedTicket(ticket);
    setComment("");
    // Chargez les commentaires pour le ticket sélectionné
    loadTicketComments(ticket);
  };

  const handleEdit = (e) => {
    const { name, value } = e.target;
    setSelectedTicket((prevTicket) => ({
      ...prevTicket,
      [name]: value,
    }));
  };

  const handleCommentChange = (e) => {
    setComment(e.target.value);
  };

  useEffect(() => {
    if (selectedTicket) {
      loadTicketComments(selectedTicket);
    }
  }, [selectedTicket]);
  
 
  
  const handleSaveComment = async () => {
    try {
      // Vérifie si le champ commentaire est vide
      if (!comment) {
        console.error("Le champ commentaire est obligatoire.");
        return;
      }
  
      // Envoyez une requête pour enregistrer le commentaire avec l'attribut ticketId
      const response = await axios.post(
        `http://localhost:8080/api/tickets/${selectedTicket.id}/comments`, 
        { 
          description: comment,
          ticketId: selectedTicket.id 
        }
      );
      
      console.log('Commentaire enregistré avec succès:', response.data);
  
      // Mettez à jour les commentaires pour le ticket sélectionné
      loadTicketComments(selectedTicket);
  
      // Effacez le champ commentaire après l'enregistrement
      setComment("");
    } catch (error) {
      console.error("Erreur lors de l'enregistrement du commentaire:", error);
    }
};

  


  return (
    <div className="content">
      <Row>
        <Col md="4">
          <Card className="ticket-list-card">
            <CardHeader>
              <CardTitle tag="h3" className="text-center">
                Ticket List
              </CardTitle>
            </CardHeader>
            <CardBody>
              <ul className="list-group">
                {tickets.map((ticket) => (
                  <li
                    key={ticket.id}
                    onClick={() => handleTicketClick(ticket)}
                    className="list-group-item list-group-item-action"
                  >
                    <strong>{ticket.description}  </strong> <br />
                    Statut : {ticket.status}<br />
                    Date de Debut : {new Date(ticket.dateDebut).toLocaleDateString()}
                    <br /> 
                    Date de Fin : {new Date(ticket.dateFin).toLocaleDateString()}
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>
        </Col>
        <Col md="8">
          {selectedTicket && (
            <Card className="ticket-details-card">
              <CardHeader>
                <CardTitle tag="h3" className="text-center">
                  Détails du Ticket
                </CardTitle>
              </CardHeader>
              <CardBody>
                <form onSubmit={updateTicket}>
                  <FormGroup>
                    <Label for="description">Description:</Label>
                    <Input
                      type="textarea"
                      name="description"
                      id="description"
                      value={selectedTicket.description || ""}
                      onChange={handleEdit}
                      required/>              
                  </FormGroup>

                  <FormGroup>
                    <Label for="dateDebut">Date de Début:</Label>
                    <Input
                      type="date"
                      name="dateDebut"
                      id="dateDebut"
                      value={selectedTicket.dateDebut || ""}
                      onChange={handleEdit}
                      required/> 
                                    
                    </FormGroup>

                    <FormGroup>
                      <Label for="dateFin">Date de Fin:</Label>
                      <Input
                        type="date"
                        name="dateFin"
                        id="dateFin"
                        value={selectedTicket.dateFin || ""}
                        onChange={handleEdit}
                      required/>
                  </FormGroup>
                  <FormGroup>
                    <Label for="assignedMember">Développeur assigné:</Label>
                    <Input
                      type="select"
                      name="assignedMember"
                      id="assignedMember"
                      value={selectedTicket.assignedTo || ""}
                      onChange={handleEdit}
                    >
                      <option value="">Sélectionner un membre</option>
                      {projectMembers.map((member) => (
                        <option key={member.id} value={member.email}>{member.email}</option>
                      ))}
                    </Input>
                  </FormGroup>
                  <FormGroup>
                    <Label for="priority">Priorité:</Label>
                    <Input
                      type="select"
                      name="priority"
                      id="priority"
                      value={selectedTicket.priority || ""}
                      onChange={handleEdit}
                    >    
                      <option value="Low">Low</option>
                      <option value="Normal">Normal</option>
                      <option value="High">High</option>
                    </Input>
                  </FormGroup>
                  <FormGroup>
                    <Label for="status">Statut:</Label>
                    <Input
                      type="select"
                      name="status"
                      id="status"
                      value={selectedTicket.status || ""}
                      onChange={handleEdit}
                    >
                      <option value="toDo">à faire</option>
                      <option value="InProgress">En cours </option>
                      <option value="done">Terminé</option>
                    </Input>
                  </FormGroup>
                  <FormGroup>
                    <Label for="type">Type:</Label>
                    <Input
                      type="select"
                      name="type"
                      id="type"
                      value={selectedTicket.type || ""}
                      onChange={handleEdit}
                    >   
                      <option value="story">Story</option>
                      <option value="task">Task</option>
                      <option value="bug">Bug</option>
                    </Input>
                  </FormGroup>
                  <Button type="submit" color="primary">
                    Mettre à jour le ticket
                  </Button>
                </form>
              </CardBody>
            </Card>
          )}
          {selectedTicket && (
            <Card className="ticket-comments-card">
              <CardHeader>
                <CardTitle tag="h3" className="text-center">
                  Commentaires du Ticket
                </CardTitle>
              </CardHeader>
              <CardBody>
                {ticketComments[selectedTicket.id] && ticketComments[selectedTicket.id].map((commentaire) => (
                  <div key={commentaire.id}>
                    <p>{commentaire.description}</p>
                    <hr />
                  </div>
                ))}
                <FormGroup>
                  <Label for="newComment">Nouveau commentaire:</Label>
                  <Input
                    type="textarea"
                    name="comment"
                    id="newComment"
                    value={comment}
                    onChange={handleCommentChange}
                    required/>
                </FormGroup>
                <Button color="primary" onClick={handleSaveComment}>
                  Enregistrer le commentaire
                </Button>
              </CardBody>
            </Card>
          )}
        </Col>
      </Row>
    </div>
  );
}

export default TicketList;
