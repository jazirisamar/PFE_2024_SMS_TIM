import React, { useState } from "react";
import { Button, Card, CardHeader, CardBody, FormGroup, Form, Input, Row, Col } from "reactstrap";
import { FaUser, FaEnvelope, FaLock } from 'react-icons/fa';
import FixedPlugin2 from "components/FixedPlugin/FixedPlugin2.js";
import { ButtonColorContext } from "contexts/ButtonColorContext";
import { FaUserPlus } from 'react-icons/fa';
import axios from "axios";

function Inscription() {
  const [showPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordsMatch, setPasswordsMatch] = useState(true);
  const [inscriptionReussie, setInscriptionReussie] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  // Confirmation du mot de passe
  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    if (confirmPassword !== "" && newPassword !== confirmPassword) {
      setPasswordsMatch(false);
    } else {
      setPasswordsMatch(true);
    }

    // Validation du mot de passe
    if (newPassword.length < 8 || !/\d/.test(newPassword)) {
      setPasswordError("Le mot de passe doit contenir au moins 8 caractères et au moins un chiffre.");
    } else {
      setPasswordError("");
    }
  };

  const handleConfirmPasswordChange = (e) => {
    const newConfirmPassword = e.target.value;
    setConfirmPassword(newConfirmPassword);
    if (password !== "" && newConfirmPassword !== password) {
      setPasswordsMatch(false);
    } else {
      setPasswordsMatch(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nom = e.target.nom.value;
    const prenom = e.target.prenom.value;
    const email = e.target.email.value;
    const motDePasse = e.target.motDePasse.value;


    try {
      const response = await axios.post('http://localhost:8080/api/admin/insert', {
        nom,
        prenom,
        email,
        motDePasse,
      });
      console.log("Utilisateur enregistré :", response.data);
      setInscriptionReussie(true);
      // Redirection vers la page de connexion après une inscription réussie
      window.location.href = '/login';

    } catch (error) {
      console.error("Erreur lors de l'enregistrement de l'utilisateur :", error);
      // Gérer les erreurs de requête ici
    }
  };

  return (
    <ButtonColorContext.Consumer>
      {({ color, changeColor }) => (
        <React.Fragment>
          <div className="content">
            <Row className="justify-content-center" style={{ marginTop: '8rem' }}>
              <Col md="6">
                <Card>
                  <CardHeader className="bg-primary text-white d-flex align-items-center justify-content-between">
                    <h5 className="title m-0 d-flex align-items-center">
                      <div className="icon-wrapper mr-2">
                        <FaUserPlus size={30} />
                      </div>
                      <div className="card-description text-white" style={{ fontWeight: 'bold' }}>
                        Inscrivez-vous dès maintenant pour devenir un Administrateur  !
                      </div>
                    </h5>
                  </CardHeader>

                  <CardBody>
                    {!inscriptionReussie ? (
                      <Form onSubmit={handleSubmit}>
                        <Row>
                          <Col md="6">
                            <FormGroup>
                              <label><FaUser /> Nom</label>
                              <Input placeholder="Nom" name="nom" type="text" required />
                            </FormGroup>
                          </Col>
                          <Col md="6">
                            <FormGroup>
                              <label><FaUser /> Prénom</label>
                              <Input placeholder="Prénom" name="prenom" type="text" required />
                            </FormGroup>
                          </Col>
                        </Row>
                        <Row>
                          <Col md="12">
                            <FormGroup>
                              <label><FaEnvelope /> Adresse e-mail</label>
                              <Input placeholder="Email" type="email" name="email" required />
                            </FormGroup>
                          </Col>

                          <Col md="12">
                            <FormGroup>
                              <label> <FaLock /> {' '}
                                Mot de passe {' '}{' '}
                              </label>
                              <div className="password-input">
                                <Input
                                  placeholder="Mot de passe"
                                  type={showPassword ? 'text' : 'password'}
                                  value={password}
                                  onChange={handlePasswordChange}
                                  required
                                  name="motDePasse"
                                />
                              </div>
                            </FormGroup>
                          </Col>

                          <Col md="12">
                            <FormGroup>
                              <label> <FaLock />{' '} Confirmez le mot de passe</label>
                              <Input
                                placeholder="Confirmez le mot de passe"
                                type="password"
                                value={confirmPassword}
                                onChange={handleConfirmPasswordChange}
                                required
                              />
                              {!passwordsMatch && (
                                <div style={{ color: "red" }}>Les mots de passe ne correspondent pas.</div>
                              )}
                              {passwordError && (
                                <div style={{ color: "red" }}>{passwordError}</div>
                              )}
                            </FormGroup>
                          </Col>
                        </Row>
                        <Button className="btn-fill" color={color} disabled={!passwordsMatch || passwordError} type="submit">
                          S'inscrire
                        </Button>
                      </Form>
                    ) : (
                      <div className="text-success">Inscription réussie !</div>
                    )}
                  </CardBody>
                </Card>
              </Col>
            </Row>
          </div>

          <FixedPlugin2 color={color} handleBgClick={changeColor} />
        </React.Fragment>
      )}
    </ButtonColorContext.Consumer>
  );
}

export default Inscription;
