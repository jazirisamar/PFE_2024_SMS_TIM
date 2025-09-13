import React, { useEffect, useState } from 'react';
import axios from 'axios';
import UserInitial from "./UserInitial";
import {
  Button, Card, CardHeader, CardBody, DropdownToggle, DropdownMenu, DropdownItem,
  UncontrolledDropdown, Modal, ModalHeader, ModalBody, ModalFooter, FormGroup, Label,
  Input, Table, Row, Col, UncontrolledTooltip
} from "reactstrap";
import FixedPlugin2 from "components/FixedPlugin/FixedPlugin2.js";
import { ButtonColorContext } from "contexts/ButtonColorContext";
import { useContext } from "react";

function Equipe() {
  const { color, changeColor } = useContext(ButtonColorContext);
  const [modalOpen1, setModalOpen1] = useState(false);
  const [addMembre, setAddMembre] = useState({ mail: '' });
  const [modalOpen2, setModalOpen2] = useState(false);
  const [projectId, setProjectId] = useState(null);
  const [Editedrole, setEditedrole] = useState(null);

  useEffect(() => {
    const storedProjectId = sessionStorage.getItem('projectId');
    if (storedProjectId) {
      setProjectId(storedProjectId);
      // Fetch the project details using the projectId if needed
    } else {
      // Handle the case where projectId is null
      console.log('No projectId found in session storage');
      // You can set a default projectId or display a message to the user
    }
  }, []);

  // Function to toggle the modal
  const toggleModal1 = () => {
    setModalOpen1(!modalOpen1);
  };
  const toggleModal2 = () => {
    setModalOpen2(!modalOpen2);
  };

  const UserList = () => {
    const [users, setUsers] = useState([]);
    console.log(' projectId ', projectId);
    useEffect(() => {
      axios
        .get(`http://localhost:8080/api/projets/membres/${projectId}`)
        .then((response) => setUsers(response.data))
        .catch((error) => console.error(error));
    }, [projectId]);

    const handleAddMember = async () => {
      console.log("Membre ajouté", addMembre);
      const emails = [addMembre.mail]; // create a list containing the email address
      try {
        const response = await axios.post(`http://localhost:8080/api/projets/${projectId}/membres/register`, emails, {
          params: {
            role: "member_kanban"
          },
          headers: {
            'Content-Type': 'application/json'
          }
        });
        console.log("Membre ajouté", response.data);
        // Fetch updated user list
        setAddMembre({ mail: '' }); // Reset input
        setModalOpen1(false); // Close modal
      } catch (error) {
        console.error("Error dans l'ajout de membre:", error);
      }
    }

    const handleAddmember = () => {
      setEditedrole();
      toggleModal2();
    };

    const handleDeletemember = (userId) => {
      console.log("Deleting member with ID:", userId);
      axios.delete(`http://localhost:8080/api/projets/deleteMembres/${projectId}/${userId}`)
        .then(response => {
          console.log("User deleted successfully:", response.data);
          // Update the user list after successful deletion
          setUsers(users.filter(user => user.id !== userId));
        })
        .catch(error => {
          console.error("Error deleting user:", error);
          // Handle error if deletion fails
        });
    };

    // Function to render member cards
    const renderMemberCard = (user) => {
      return (
        <tr key={user.id}>
          <td>
            <UserInitial nom={user.nom} />
          </td>
          <td>
            <p className="text-muted">{user.id}</p>
          </td>
          <td>
            <p className="text-muted">{user.nom}</p>
          </td>
          <td>
            <p className="text-muted">{user.email}</p>
          </td>
          <td>
            <p className="text-muted">{user.role}</p>
          </td>
          <td className="td-actions text-right">
          </td>
          <td>
            <Button
              color="danger"
              id={`tooltipDelete${user.id}`}
              title="Delete member"
              type="button"
              outline
              size="sm"
              className="btn-link btn-neutral btn-round btn-icon"
              onClick={() => handleDeletemember(user.email)}
            >
              <i className="tim-icons icon-trash-simple" />
            </Button>
            <UncontrolledTooltip delay={0} target={`tooltipDelete${user.id}`} placement="right">
              Delete member
            </UncontrolledTooltip>
          </td>
        </tr>
      );
    };

    return (
      <>
        <div className="content align-items-center">
          <Row>
            <Col xs={12}>
              <Card className="card-tasks">
                <CardHeader style={{ backgroundColor: "primary" }}>
                  <h6 className="title d-inline">Équipe de projet 1</h6>
                  <UncontrolledDropdown>
                    <DropdownToggle caret className="btn-icon" color="link" data-toggle="dropdown" type="button">
                      <i className="tim-icons icon-settings-gear-63" />
                    </DropdownToggle>
                    <DropdownMenu aria-labelledby="dropdownMenuLink" right>
                      <DropdownItem href="#pablo" onClick={(e) => e.preventDefault()}>
                        Action
                      </DropdownItem>
                      <DropdownItem href="#pablo" onClick={(e) => e.preventDefault()}>
                        Another action
                      </DropdownItem>
                      <DropdownItem href="#pablo" onClick={(e) => e.preventDefault()}>
                        Something else
                      </DropdownItem>
                    </DropdownMenu>
                  </UncontrolledDropdown>
                </CardHeader>
                <CardBody>
                  <div className="table-full-width table-responsive">
                    <Table>
                      <thead className="text-primary">
                        <tr>
                          <th>Photo</th>
                          <th>Member ID</th>
                          <th>Member Name</th>
                          <th>Member Mail</th>
                          <th>Member Role</th>
                          <th>Edit</th>
                          <th>Delete</th>
                        </tr>
                      </thead>
                      <tbody>{users.map((user) => renderMemberCard(user))}</tbody>
                    </Table>
                  </div>
                </CardBody>
              </Card>
            </Col>
          </Row>
          <Button color="primary" className="btn-round d-flex align-items-center" onClick={handleAddmember}>
            <i className="tim-icons icon-simple-add mr-2" />
            ajouter membre
          </Button>
        </div>
        <Modal isOpen={modalOpen2} toggle={toggleModal2}>
          <ModalHeader toggle={toggleModal2}>Ajouter Member</ModalHeader>
          <ModalBody>
            <FormGroup>
              <Label for="memberRole">Mail de Membre </Label>
              <div className="custom-control custom-switch">
                <Label for="memberRole">Mail de Membre </Label>
                <Input type="text" name="membermail" id="membermail" placeholder="Enter mail" style={{ color: 'black' }}
                  value={addMembre.mail}
                  onChange={(e) => setAddMembre({ mail: e.target.value })}
                />
              </div>
            </FormGroup>
          </ModalBody>
          <ModalFooter>
            <Button color="primary" onClick={handleAddMember}>Save</Button>
            <Button color="secondary" onClick={toggleModal2}>Cancel</Button>
          </ModalFooter>
        </Modal>
        <FixedPlugin2 color={color} handleBgClick={changeColor} />
      </>
    );
  }

  return <UserList />;
}

export default Equipe;
