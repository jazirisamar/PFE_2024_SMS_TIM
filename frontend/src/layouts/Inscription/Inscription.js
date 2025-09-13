import React, { useState } from "react";
import { Button, Card, CardHeader, CardBody, FormGroup, Form, Input, Row, Col } from "reactstrap";
import { FaUser, FaEnvelope, FaLock } from 'react-icons/fa';
import FixedPlugin2 from "components/FixedPlugin/FixedPlugin2.js";
import { ButtonColorContext } from "contexts/ButtonColorContext";
import { FaUserPlus,FaCheckCircle } from 'react-icons/fa';
import 'animate.css/animate.min.css';
import axios from "axios";
import "views/icon.css";
import "./Inscription.css"

function Inscription() {
  const [showPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordsMatch, setPasswordsMatch] = useState(true);
  const [inscriptionReussie, setInscriptionReussie] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [emailError, setEmailError] = useState(""); // Nouvelle erreur d'email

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

  // Fonction pour vérifier l'existence de l'email
  const checkEmailExists = async (email) => {
    try {
      const response = await axios.get('http://localhost:8080/api/users/check-email', {
        params: { email }
      });
      return response.data;
    } catch (error) {
      console.error("Erreur lors de la vérification de l'email :", error);
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nom = e.target.nom.value;
    const prenom = e.target.prenom.value;
    const mail = e.target.mail.value;
    const motDePasse = e.target.motDePasse.value;

    // Vérifier si l'email existe déjà
    const emailExists = await checkEmailExists(mail);
    if (emailExists) {
      setEmailError("Cet email est déjà utilisé. Veuillez en choisir un autre.");
      return;
    } else {
      setEmailError("");
    }

    try {
      const response = await axios.post('http://localhost:8080/api/users/insert', {
        nom,
        prenom,
        mail,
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
                <Card className="shadow-lg animate__animated animate__fadeInDown">
                <CardHeader className="bg-primary text-white d-flex align-items-center justify-content-between p-3 shadow-sm">
                  
                    <h5 className="title m-0 d-flex align-items-center">
                      <div className="icon-wrapper mr-3">
                        <FaUserPlus  size={30} style={{ transition: 'color 0.3s ease' }} />
                      </div>
                      <div className="card-description text-white" style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>
                        Inscrivez-vous dès maintenant pour devenir membre de notre équipe de gestion de projet agile !
                      </div>
                    </h5>
                  </CardHeader>

                  <CardBody>
                    {!inscriptionReussie ? (
                      <Form onSubmit={handleSubmit}>
                        <Row>
                          <Col md="6">
                            <FormGroup>
                              <label className="d-flex align-items-center"><FaUser className="mr-2" /> Nom</label>
                              <Input placeholder="Nom" name="nom" type="text" required />
                            </FormGroup>
                          </Col>
                          <Col md="6">
                            <FormGroup>
                              <label className="d-flex align-items-center"><FaUser className="mr-2" /> Prénom</label>
                              <Input placeholder="Prénom" name="prenom" type="text" required />
                            </FormGroup>
                          </Col>
                        </Row>
                        <Row>
                          <Col md="12">
                            <FormGroup>
                              <label className="d-flex align-items-center"><FaEnvelope className="mr-2" /> Adresse e-mail</label>
                              <Input placeholder="Email" type="email" name="mail" required />
                              {emailError && (
                                <div style={{ color: "red" }}>{emailError}</div>
                              )}
                            </FormGroup>
                          </Col>

                          <Col md="12">
                            <FormGroup>
                              <label className="d-flex align-items-center"><FaLock className="mr-2" /> Mot de passe</label>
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
                              <label className="d-flex align-items-center"><FaLock className="mr-2" /> Confirmez le mot de passe</label>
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
                        <div className="d-flex justify-content-center">
                          <Button
                            className="btn-fill"
                            color={color}
                            disabled={!passwordsMatch || passwordError}
                            type="submit"
                            style={{
                              fontWeight: 'bold',
                              fontSize: '16px',
                              padding: '12px 30px',
                              borderRadius: '30px',
                              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                              transition: 'all 0.3s ease',
                            }}
                          >
                            <FaUserPlus  />
                            S'inscrire
                          </Button>
                        </div>
                      </Form>
                    ) : (
                      <div className="text-success bg-light border border-success p-3 rounded d-flex align-items-center">
                      <FaCheckCircle size={20} className="mr-2" />
                      Inscription réussie !
                    </div>                    )}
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
