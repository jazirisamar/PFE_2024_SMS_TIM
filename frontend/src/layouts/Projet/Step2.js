import React, { useState } from "react";
import { FormGroup, Form, Input, Button, Col, Row, UncontrolledAlert } from "reactstrap";
import FixedPlugin2 from "components/FixedPlugin/FixedPlugin2.js";
import { ButtonColorContext } from "contexts/ButtonColorContext";
import Step3 from "./Step3";
import Step1 from "./Step1";
import axios from 'axios';

function Step2({ projectDetails }) {
    const [nextStep, setNextStep] = useState(false);
    const [scrumMasterEmail, setScrumMasterEmail] = useState('');
    const [goBack, setGoBack] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    const [alertColor, setAlertColor] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateEmail(scrumMasterEmail)) {
            setAlertMessage("L'e-mail saisi n'est pas valide.");
            setAlertColor('danger');
            setShowAlert(true);
            return;
        }
    
        try {
            const response = await axios.get(`http://localhost:8080/api/users/checkEmail/${scrumMasterEmail}`);
            
            if (response.data === true) { 
                SendEmailsScrumMaster();
                setNextStep(true);
            } else {
                setAlertMessage("L'adresse e-mail du Scrum Master que vous avez assignée n'est pas déjà inscrite.");
                setAlertColor('danger');
                setShowAlert(true);
                setScrumMasterEmail('');
            }
        } catch (error) {
            console.error('Erreur lors de la validation de l\'adresse e-mail du Scrum Master :', error);
            setAlertMessage("Une erreur s'est produite lors de la validation de l'e-mail.");
            setAlertColor('danger');
            setShowAlert(true);
        }
        
    };
    

    const SendEmailsScrumMaster = async () => {
        try {
            await axios.post('http://localhost:8080/api/email/send', null, {
                params: {
                    to: scrumMasterEmail,
                    subject: 'Invitation à rejoindre le projet en tant que Scrum Master',
                    body: `Bonjour,\n\nVous êtes invité à rejoindre le projet en tant que Scrum Master. Veuillez cliquer sur le lien ci-dessous pour accéder à la page de connexion et confirmer votre rôle Cordialement,`
                }
            });
        } catch (error) {
            console.error('Erreur lors de l\'envoi de l\'e-mail :', error);
        }
    };

    const handleBack = () => {
        setGoBack(true);
    };

    const validateEmail = (email) => {
        // Expression régulière pour la validation de l'e-mail
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    if (nextStep) {
        return <Step3 projectDetails={projectDetails} scrumMasterEmail={scrumMasterEmail} />
    }

    if (goBack) {
        return <Step1 />;
    }

    return (
        <ButtonColorContext.Consumer>
            {({ color, changeColor }) => (
                <React.Fragment>
                    {showAlert && (
                        <div className="d-flex justify-content-center ">
                            <Col md="6" className="text-center" >
                                <UncontrolledAlert color={alertColor}>
                                    {alertMessage}
                                </UncontrolledAlert>
                            </Col>
                        </div>
                    )}
                    <div className="content d-flex justify-content-center align-items-center">
                        <div className="text-center" style={{ marginTop: '10rem' }}>
                            <p className="mb-4" style={{ fontSize: "50px", fontWeight: 'bold' }}>Quel Scrum Master souhaitez-vous donner<br /> à votre projet ?</p>
                            <Form onSubmit={handleSubmit} style={{ marginTop: '6rem' }}>
                                <FormGroup>
                                    <Row>
                                        <Col md="6" className="mx-auto">
                                            <div className="input-group">
                                                <Input
                                                    style={{ height: '50px' }}
                                                    placeholder="Saisissez l'e-mail du Scrum Master"
                                                    type="email"
                                                    value={scrumMasterEmail}
                                                    onChange={(e) => setScrumMasterEmail(e.target.value)}
                                                />
                                            </div>
                                        </Col>
                                    </Row>
                                </FormGroup>
                                <hr className="mb-4" />
                                <Row>
                                    <Col>
                                        <Button className="btn-fill mr-2" color={color} onClick={handleBack}>
                                            Retour
                                        </Button>
                                    </Col>
                                    <Col>
                                        <Button className="btn-fill ml-2" color={color} type="submit" >
                                            Suivant
                                        </Button>
                                    </Col>
                                </Row>
                            </Form>
                        </div>
                    </div>
                    <FixedPlugin2 color={color} handleBgClick={changeColor} />
                </React.Fragment>
            )}
        </ButtonColorContext.Consumer>
    );
}

export default Step2;
