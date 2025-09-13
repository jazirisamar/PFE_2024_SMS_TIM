import React, { useContext, useState, useEffect } from "react";
import axios from "axios";
import FixedPlugin2 from "components/FixedPlugin/FixedPlugin2.js";
import { ButtonColorContext } from "contexts/ButtonColorContext";
import {
  Card,
  CardHeader,
  CardBody,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  UncontrolledDropdown,
  Badge,
  Row,
  Col,
  FormGroup,
  Input,
  Button,
} from "reactstrap";

import { useParams, useLocation } from 'react-router-dom';

function Ticket() {
  const { color, changeColor } = useContext(ButtonColorContext);
  const [comments, setComments] = useState({});
  const [newComments, setNewComments] = useState({}); // Changement ici
  const [tickets, setTickets] = useState([]);
  const { projectId } = useParams();
  const location = useLocation();
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    const cachedUserEmail = localStorage.getItem('userEmail');
    if (cachedUserEmail) {
      setUserEmail(cachedUserEmail);
    } else {
      setUserEmail(location.state?.userEmail);
      localStorage.setItem('userEmail', location.state?.userEmail);
    }
  }, [location]);

  useEffect(() => {
    const fetchAssignedTickets = async () => {
      try {
        if (projectId && userEmail) {
          console.log(`Fetching tickets for user: ${userEmail}`);
          const response = await axios.get(`http://localhost:8080/api/tickets/assigned/${userEmail}`);
          console.log("Tickets fetched successfully", response.data);
          setTickets(response.data);

          // Fetch comments for each ticket
          const commentsPromises = response.data.map(ticket => axios.get(`http://localhost:8080/api/tickets/${ticket.id}/comments`));
          const commentsResponses = await Promise.all(commentsPromises);
          const commentsData = commentsResponses.map(response => response.data);
          const commentsObj = {};
          commentsData.forEach((comments, index) => {
            commentsObj[response.data[index].ticketId] = comments;
          });
          setComments(commentsObj);
        }
      } catch (error) {
        console.error("Error fetching assigned tickets", error);
      }
    };

    fetchAssignedTickets();
  }, [projectId, userEmail]);

  const addComment = async (ticketId, comment) => {
    try {
      const response = await axios.post(`http://localhost:8080/api/tickets/${ticketId}/comments`, { description: comment });
      console.log('Comment added successfully:', response.data);
      setComments(prevComments => ({
        ...prevComments,
        [ticketId]: [...(prevComments[ticketId] || []), response.data],
      }));
      setNewComments(prevNewComments => ({ ...prevNewComments, [ticketId]: "" })); // Clear the input after adding a comment
    } catch (error) {
      console.error("Error adding comment:", error);
    }
  };

  const handleStatusUpdate = async (ticketId, newStatus) => {
    try {
      const response = await axios.put(`http://localhost:8080/api/tickets/updates/${ticketId}`, newStatus);
      console.log('Ticket mis à jour avec succès:', response.data);
      setTickets((prevTickets) =>
        prevTickets.map((ticket) =>
          ticket.id === ticketId ? { ...ticket, status: newStatus } : ticket
        )
      );
    } catch (error) {
      console.error("Erreur lors de la mise à jour du ticket:", error);
    }
  };

  const handleCommentChange = (ticketId, comment) => {
    setNewComments(prevNewComments => ({ ...prevNewComments, [ticketId]: comment }));
  };

  const renderTicketCard = (ticket) => {
    const status = ticket.status;

    return (
      <Col xs={12} md={6} lg={4} key={ticket.id}>
        <Card className="mt-4">
          <CardHeader>
            <div className="d-flex justify-content-between align-items-center">
              <h4 className="mb-0">Mettre à jour votre Tickets</h4>
              <UncontrolledDropdown>
                <DropdownToggle caret className="btn-icon" color="link" data-toggle="dropdown" type="button">
                  <i className="tim-icons icon-settings-gear-63 icon-color-change" title="Mettre à jour votre ticket" style={{ size: "100px" }} />
                </DropdownToggle>
                <DropdownMenu aria-labelledby="dropdownMenuLink" right>
                  <DropdownItem onClick={() => handleStatusUpdate(ticket.id, "ToDo")}>
                    à faire
                  </DropdownItem>
                  <DropdownItem onClick={() => handleStatusUpdate(ticket.id, "InProgress")}>
                    En cours
                  </DropdownItem>
                  <DropdownItem onClick={() => handleStatusUpdate(ticket.id, "Done")}>
                    Terminé
                  </DropdownItem>
                </DropdownMenu>
              </UncontrolledDropdown>
            </div>
          </CardHeader>

          <CardBody>
            <h6 className="title mb-0">{ticket.description}</h6>
            <p className="mb-3"></p>
            {comments[ticket.id] && Array.isArray(comments[ticket.id]) && comments[ticket.id].map((comment, index) => (
              <p key={index} className="mb-1 text-muted">- {comment.description}</p>
            ))}

            <FormGroup className="mb-0">
              <Input
                type="text"
                placeholder="Add a comment..."
                value={newComments[ticket.id] || ""}
                onChange={(e) => handleCommentChange(ticket.id, e.target.value)}
              />
              <Button color="primary" size="sm" onClick={() => addComment(ticket.id, newComments[ticket.id] || "")}>
                Ajouter un commentaire
              </Button>
            </FormGroup>
            <Badge color={getStatusColor(status)} className="float-right">{status}</Badge>
          </CardBody>
        </Card>
      </Col>
    );
  };

  if (!userEmail) {
    return <p>user not defined</p>;
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "ToDo":
        return "warning";
      case "InProgress":
        return "primary";
      case "Done":
        return "success";
      default:
        return "secondary";
    }
  };

  return (
    <div className="content">
      {userEmail ? (
        <Row>
          {tickets.length === 0 ? (
            <p>No tickets assigned.</p>
          ) : (
            tickets.map((ticket) => renderTicketCard(ticket))
          )}
        </Row>
      ) : (
        <p>Loading...</p>
      )}
      <FixedPlugin2 color={color} handleBgClick={changeColor} />
    </div>
  );
}

export default Ticket;
