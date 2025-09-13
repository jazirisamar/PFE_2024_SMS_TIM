import React, { useState } from "react";
import { FormGroup, Form, Input, Button, Col, Row, UncontrolledAlert } from "reactstrap";
import FixedPlugin2 from "components/FixedPlugin/FixedPlugin2.js";
import { ButtonColorContext } from "contexts/ButtonColorContext";
import Step4 from "./Step4";
import axios from 'axios';
import Step2 from "./Step2";
import Step1 from "./Step1";

function Step3({ projectDetails, scrumMasterEmail }) {
    const [nextStep, setNextStep] = useState(false);
    const [developmentTeam, setDevelopmentTeam] = useState('');
    const [error, setError] = useState('');
    const [goBack, setGoBack] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    const [alertColor, setAlertColor] = useState('');

    const sendEmailsTeam = async (emailList) => {
        try {
            // Sending emails to development team
            for (const email of emailList) {
                await axios.post('http://localhost:8080/api/email/send', null, {
                    params: {
                        to: email.trim(),
                        subject: 'Vous êtes invité à rejoindre le projet',
                        body: `Bonjour,\n\nVous êtes invité à rejoindre le projet en tant que membre de l'équipe de développement. Cordialement,`
                    }
                });
            }
        } catch (error) {
            console.error('Erreur lors de l\'envoi des e-mails à l\'équipe de développement :', error);
            setError('Une erreur est survenue, veuillez réessayer plus tard');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!developmentTeam.trim()) {
            setAlertMessage('Veuillez saisir au moins une adresse e-mail');
            setAlertColor('danger');
            setShowAlert(true);
            return;
        }
        
        const emailList = developmentTeam.split(/[,\s]+/).filter(email => email.trim() !== '');
        
        // Check if emails belong to registered users
        const validEmails = await Promise.all(emailList.map(async email => {
            try {
                const response = await axios.get(`http://localhost:8080/api/users/checkEmail/${email}`);
                return response.data ? email : null; // Return the email if user exists, null otherwise
            } catch (error) {
                console.error('Erreur lors de la vérification de l\'utilisateur :', error);
                return null;
            }
        }));
        
        const validEmailList = validEmails.filter(email => email !== null); // Filter out null values
        
        if (validEmailList.length === 0) {
            setAlertMessage('Aucune adresse e-mail valide trouvée parmi les utilisateurs enregistrés');
            setAlertColor('danger');
            setShowAlert(true);
            return;
        }

        await sendEmailsTeam(validEmailList); // Send invitations to valid email addresses
        setNextStep(true);
    };

    const handleBack = () => {
        setGoBack(true);
    };

    if (goBack) {
        if (projectDetails.type === 'Kanban') {
            return <Step1 />;
        } else {
            return <Step2 />;
        }
    }

    if (nextStep) {
        return <Step4 projectDetails={projectDetails} scrumMasterEmail={scrumMasterEmail} developmentTeam={developmentTeam} />;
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
                            <p className="mb-4" style={{ fontSize: "50px", fontWeight: 'bold' }}>Invitez l'équipe de développement <br /> à votre projet ?</p>
                            <Form onSubmit={handleSubmit} style={{ marginTop: '6rem' }}>
                                <FormGroup>
                                    <Row>
                                        <Col md="6" className="mx-auto">
                                            <div className="input-group">
                                                <Input
                                                    style={{ height: '50px' }}
                                                    placeholder="Saisir des adresses e-mail, séparées par des virgules ou des espaces "
                                                    type="text"
                                                    value={developmentTeam}
                                                    onChange={(e) => setDevelopmentTeam(e.target.value)}
                                                />
                                            </div>
                                        </Col>
                                    </Row>
                                </FormGroup>
                                {error && <p className="text-danger">{error}</p>}
                                <hr className="mb-4" />
                                <Row>
                                    <Col>
                                        <Button className="btn-fill mr-2" color={color} onClick={handleBack}>
                                            Retour
                                        </Button>
                                    </Col>
                                    <Col>
                                        <Button className="btn-fill ml-2" color={color} type="submit">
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

export default Step3;
