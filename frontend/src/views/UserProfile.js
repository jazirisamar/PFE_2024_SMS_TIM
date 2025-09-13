import React, { useState, useEffect, useCallback } from "react";
import axios from 'axios';
import { Button, Card, CardBody, FormGroup, Form, Input, Row, CardText, Col, CardFooter } from "reactstrap";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const UserProfileAdmin = () => {
  const [membre, setMembre] = useState({
    nom: '',
    prénom: '',
    email: '',
    motDePasse: '',
    prenom: '',
    projectCount: 0
  });

  // Récupérer l'email de l'utilisateur à partir du localStorage
  const userEmail = localStorage.getItem('userEmail');

  const fetchUserIdByEmail = useCallback(async () => {
    try {
      const response = await axios.post('http://localhost:8080/api/users/findId', { email: userEmail });
      return response.data;
    } catch (error) {
      console.error("Error fetching user ID by email:", error);
    }
  }, [userEmail]);

  useEffect(() => {
    async function fetchData() {
      const userId = await fetchUserIdByEmail();
      if (userId) {
        const response = await axios.get(`http://localhost:8080/api/users/find/${userId}`);
        setMembre(response.data);
      }
    }
    fetchData();
  }, [fetchUserIdByEmail]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setMembre(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleUpdateProfile = async () => {
    try {
      const userId = await fetchUserIdByEmail();
      const response = await axios.put(`http://localhost:8080/api/users/update/${userId}`, membre);
      console.log("User profile updated successfully:", response.data);
      toast.success('Profil utilisateur mis à jour avec succès !', { /* Toast notifications */ });
    } catch (error) {
      console.error("Error updating user profile:", error);
      toast.error('Erreur lors de la mise à jour du profil utilisateur !', { /* Toast notifications */ });
    }
  };

  return (
    <div className="content">
      <ToastContainer />
      <Row>
      <Col md="4">
            <Card className="card-user">
              <CardBody className="text-center">
                <CardText />
                <div className="author">
                  <div className="block block-one" />
                  <div className="block block-two" />
                  <div className="block block-three" />
                  <div className="block block-four" />
                  <a href="#pablo" onClick={(e) => e.preventDefault()}>
                    <img
                      alt="..."
                      className="avatar"
                      src={require("assets/img/img.jpg")}
                    />
                  </a>
                  <h5 className="text-center">{membre.email}</h5>
                  <h5 className="description  text-muted">{membre.nom}{' '}{membre.prenom}</h5>
                 


                            </div>
                <div className="card-description">
                Gérez vos informations personnelles
                </div>
              </CardBody>
              <CardFooter>
                <div className="button-container">
                  <Button className="btn-icon btn-round" color="facebook">
                    <i className="fab fa-facebook" />
                  </Button>
                  <Button className="btn-icon btn-round" color="twitter">
                    <i className="fab fa-twitter" />
                  </Button>
                  <Button className="btn-icon btn-round" color="google">
                    <i className="fab fa-google-plus" />
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </Col>

        <Col md="8">
          <Card>
            <CardBody>
              <Form>
                <Row style={{height:"100px"}}>
                  <Col md="12">
                    <FormGroup>
                      <label>Nom</label>
                      <Input
                        placeholder="Nom"
                        type="text"
                        name="nom"
                        value={membre.nom}
                        onChange={handleInputChange}
                      />
                    </FormGroup>
                  </Col>
              </Row>
              <Row style={{height:"100px"}}>
                  <Col md="12">
                    <FormGroup>
                      <label>Prénom</label>
                      <Input
                        placeholder="prenom"
                        type="text"
                        name="prenom"
                        value={membre.prenom}
                        onChange={handleInputChange}
                      />
                    </FormGroup>
                  </Col>
                </Row>
            
                <Row style={{height:"100px"}}>
                  <Col md="12">
                    <FormGroup>
                      <label>Mot de passe</label>
                      <Input
                        placeholder="Mot de passe"
                        type="password"
                        name="motDePasse"
                        value={membre.motDePasse}
                        onChange={handleInputChange}
                      />
                    </FormGroup>
                  </Col>
                </Row>
              </Form>
              <Button className="btn-fill" color="primary" type="submit" onClick={handleUpdateProfile}>
                Enregistrer
              </Button>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default UserProfileAdmin;
