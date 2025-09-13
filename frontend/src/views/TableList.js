import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import {
  Card,
  CardHeader,
  CardBody,
  CardTitle,
  Table,
  Dropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  Button,
} from 'reactstrap';
import './TableList.css';

function TableList() {
  const location = useLocation();
  const [tickets, setTickets] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [currentTicketId, setCurrentTicketId] = useState(null);
  const openSprintId = localStorage.getItem('startedSprintId'); // Récupérer l'ID du sprint depuis le localStorage
  const [sprintTerminated, setSprintTerminated] = useState(false); // Ajouter cet état


  const toggleDropdown = (ticketId) => {
    setCurrentTicketId(ticketId);
    setDropdownOpen(!dropdownOpen);
  };

  useEffect(() => {
    // Fetch des tickets associés à l'ID du sprint ouvert
    const fetchTickets = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/api/sprints/sprints/${openSprintId}`);
        const ticketsData = [];
        const epics = response.data;
  
        for (const epic of epics) {
          const ticketsResponse = await axios.get(`http://localhost:8080/api/epics/epics/${epic.idEpic}`);
          ticketsData.push(...ticketsResponse.data);
        }
  
        setTickets(ticketsData);
      } catch (error) {
        console.error("Erreur lors de la récupération des tickets pour le sprint ID", openSprintId, "!", error);
      }
    };

    if (openSprintId) {
      fetchTickets();
    }
  }, [openSprintId]);

  const handleStatusChange = async (ticketId, newStatus) => {
    try {
      // Envoi de la requête pour mettre à jour le statut du ticket
      const response = await axios.put(`http://localhost:8080/api/tickets/updates/${ticketId}`, newStatus);
  
      // Vérifiez si la réponse est réussie
      if (response.status === 200) {
        console.log('Ticket mis à jour avec succès:', response.data);
        
        // Met à jour le statut du ticket dans l'état local
        setTickets((prevTickets) =>
          prevTickets.map((ticket) =>
            ticket.id === ticketId ? { ...ticket, status: newStatus } : ticket
          )
        );
      } else {
        console.error('Échec de la mise à jour du ticket.');
      }
    } catch (error) {
      console.error('Erreur lors de la mise à jour du ticket:', error);
    }
  };
  const handleEndSprint = () => {
    // Vider le tableau de tickets
    setTickets([]);
    setSprintTerminated(true);
    localStorage.removeItem('startedSprintId');

  };
  
  return (
    <div className="content">
      <Card className="mt-3">
        <CardHeader>
          <CardTitle>Tickets</CardTitle>
        </CardHeader>
        <CardBody>
          <div className="table-container">
            {sprintTerminated ? (
              <p>Aucun ticket disponible. Le sprint est terminé.</p>
            ) : (
              <Table responsive className="ticket-table">
                <thead>
                  <tr>
                    <th>Description</th>
                    <th>Type</th>
                    <th>Assigné à</th>
                    <th>Date de début</th>
                    <th>Date de fin</th>
                    <th>Priorité</th>
                    <th>Statut</th>
                    <th>Mettre à jour le statut</th>
                  </tr>
                </thead>
                <tbody>
                  {tickets.map((ticket) => (
                    <tr key={ticket.id} className="ticket-row">
                      <td>{ticket.description}</td>
                      <td>{ticket.type}</td>
                      <td>{ticket.assignedTo}</td>
                      <td>{new Date(ticket.dateDebut).toLocaleDateString()}</td>
                      <td>{new Date(ticket.dateFin).toLocaleDateString()}</td>
                      <td>{ticket.priority}</td>
                      <td>{ticket.status}</td>
                      <td>
                        <Dropdown
                          isOpen={dropdownOpen && currentTicketId === ticket.id}
                          toggle={() => toggleDropdown(ticket.id)}
                        >
                          <DropdownToggle caret className="status-dropdown" color='primary'>
                            {ticket.status}
                          </DropdownToggle>
                          <DropdownMenu>
                            <DropdownItem onClick={() => handleStatusChange(ticket.id, 'toDo')}>
                              To-Do
                            </DropdownItem>
                            <DropdownItem onClick={() => handleStatusChange(ticket.id, 'InProgress')}>
                              In Progress
                            </DropdownItem>
                            <DropdownItem onClick={() => handleStatusChange(ticket.id, 'Done')}>
                              Done
                            </DropdownItem>
                          </DropdownMenu>
                        </Dropdown>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </div>
        </CardBody>
        <Button color="primary" onClick={handleEndSprint}>Terminer Sprint</Button>
      </Card>
    </div>
  );
}  
export default TableList;
