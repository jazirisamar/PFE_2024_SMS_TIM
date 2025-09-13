// Importez useState, useEffect et axios si ce n'est pas déjà fait
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Card, CardHeader, CardBody, Collapse, Row, Col, Button, Modal, ModalHeader, ModalBody, ModalFooter, Form, FormGroup, Label, Input } from "reactstrap";
import { FaComment, FaTrash, FaEdit } from "react-icons/fa"; // Importez les icônes nécessaires

function Notifications() {
  const [ticketsWithComments, setTicketsWithComments] = useState([]);
  const [userEmail, setUserEmail] = useState('');
  const [editCommentModal, setEditCommentModal] = useState(false);
  const [editedComment, setEditedComment] = useState('');
  const [selectedCommentId, setSelectedCommentId] = useState('');

  useEffect(() => {
    const cachedUserEmail = localStorage.getItem('userEmail');
    if (cachedUserEmail) {
      setUserEmail(cachedUserEmail);
      fetchTicketsWithComments(cachedUserEmail);
    }
  }, []);

  const fetchTicketsWithComments = async (email) => {
    try {
      const response = await axios.get(`http://localhost:8080/api/tickets/assigned/${email}`);
      const tickets = response.data;
      // Fetch comments for each ticket
      const ticketsWithCommentsPromises = tickets.map(async (ticket) => {
        const commentsResponse = await axios.get(`http://localhost:8080/api/tickets/${ticket.id}`);
        return {
          ...ticket,
          comments: commentsResponse.data,
          isOpen: false,
        };
      });
      const ticketsWithComments = await Promise.all(ticketsWithCommentsPromises);
      setTicketsWithComments(ticketsWithComments);
    } catch (error) {
      console.error("Error fetching tickets with comments", error);
    }
  };

  const toggleCollapse = (ticketId) => {
    setTicketsWithComments((prevTickets) =>
      prevTickets.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, isOpen: !ticket.isOpen } : ticket
      )
    );
  };

  const deleteComment = async (commentId) => {
    try {
      const response = await axios.delete(`http://localhost:8080/api/commentaires/${commentId}`);
      if (response.status === 200 || response.status === 204) {
        const updatedTickets = ticketsWithComments.map((ticket) => ({
          ...ticket,
          comments: Array.isArray(ticket.comments)
            ? ticket.comments.filter((comment) => comment.idCommentaire !== commentId)
            : [],
        }));
        setTicketsWithComments(updatedTickets);
      } else {
        console.error(`Error deleting comment with ID ${commentId}: ${response.status}`);
      }
    } catch (error) {
      console.error(`Error deleting comment with ID ${commentId}:`, error);
    }
  };

  const toggleEditCommentModal = () => {
    setEditCommentModal(!editCommentModal);
  };

  const handleEditComment = async () => {
    try {
      const response = await axios.put(`http://localhost:8080/api/commentaires/${selectedCommentId}`, { description: editedComment });
      if (response.status === 200) {
        const updatedTickets = ticketsWithComments.map((ticket) => ({
          ...ticket,
          comments: Array.isArray(ticket.comments)
            ? ticket.comments.map((comment) =>
                comment.idCommentaire === selectedCommentId ? { ...comment, description: editedComment } : comment
              )
            : [],
        }));
        setTicketsWithComments(updatedTickets);
        toggleEditCommentModal();
      } else {
        console.error(`Error updating comment with ID ${selectedCommentId}: ${response.status}`);
      }
    } catch (error) {
      console.error(`Error updating comment with ID ${selectedCommentId}:`, error);
    }
  };

  const handleEditButtonClick = (commentId, commentDescription) => {
    setSelectedCommentId(commentId);
    setEditedComment(commentDescription);
    toggleEditCommentModal();
  };

  return (
    <div className="content">
      <Row>
        {ticketsWithComments.map((ticket) => (
          <Col md="6" key={ticket.id}>
            <Card className="mb-3">
              <CardHeader onClick={() => toggleCollapse(ticket.id)} style={{ cursor: "pointer" }}>
                <h4>{ticket.description}</h4>
              </CardHeader>
              <Collapse isOpen={ticket.isOpen}>
                <CardBody>
                  {Array.isArray(ticket.comments) && ticket.comments.length === 0 ? (
                    <p>Aucun commentaire.</p>
                  ) : (
                    <ul className="list-unstyled">
                      {Array.isArray(ticket.comments) ? (
                        ticket.comments.map((comment) => (
                          <li key={comment.idCommentaire} className="mb-2 d-flex align-items-start justify-content-between">
                            <FaComment className="mr-2 mt-1" size={20} />
                            <div>
                              <p className="mb-0">{comment.description}</p>
                              <small className="text-muted">Date: {new Date(comment.date).toLocaleString()}</small>
                            </div>
                            <div>
                              <Button
                                color="danger"
                                size="sm"
                                className="mr-2"
                                onClick={() => deleteComment(comment.idCommentaire)}
                              >
                                <FaTrash />
                              </Button>
                              <Button
                                color="primary"
                                size="sm"
                                onClick={() => handleEditButtonClick(comment.idCommentaire, comment.description)}
                              >
                                <FaEdit />
                              </Button>
                            </div>
                          </li>
                        ))
                      ) : (
                        <p>Aucun commentaire</p>
                      )}
                    </ul>
                  )}
                </CardBody>
              </Collapse>
            </Card>
          </Col>
        ))}
      </Row>
      <Modal isOpen={editCommentModal} toggle={toggleEditCommentModal}>
        <ModalHeader toggle={toggleEditCommentModal}>Modifier le commentaire</ModalHeader>
        <ModalBody>
          <Form>
            <FormGroup>
              <Label for="editedComment">Commentaire</Label>
              <Input
                type="textarea"
                name="editedComment"
                id="editedComment"
                value={editedComment}
                onChange={(e) => setEditedComment(e.target.value)}
                style={{color:"black"}}
                />
                </FormGroup>
                </Form>
                </ModalBody>
                <ModalFooter>
                <Button color="primary" onClick={handleEditComment}>
                Enregistrer les modifications
                </Button>
                <Button color="secondary" onClick={toggleEditCommentModal}>
                Annuler
                </Button>
                </ModalFooter>
                </Modal>
                </div>
                );
                }
                
                export default Notifications;
