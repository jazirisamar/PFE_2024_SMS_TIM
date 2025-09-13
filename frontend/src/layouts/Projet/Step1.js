import React, { useState, useEffect } from "react";
import { FormGroup, Input, Button, Col, Row, UncontrolledAlert } from "reactstrap";
import FixedPlugin2 from "components/FixedPlugin/FixedPlugin2.js";
import { ButtonColorContext } from "contexts/ButtonColorContext";
import Step2 from "./Step2";
import Step3 from "./Step3";
import Step0 from "./Step0";

function Step1({ projectType }) {
    const [nextStep, setNextStep] = useState(false);
    const [projectName, setProjectName] = useState('');
    const [goBack, setGoBack] = useState(false);
    const [projectDetails, setProjectDetails] = useState({});
    const [type, setType] = useState('');
    const [showAlert, setShowAlert] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    const [alertColor, setAlertColor] = useState('');


    useEffect(() => {
        setType(projectType);
    }, [projectType]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (projectName.trim() === '') {
            setAlertMessage('Veuillez saisir un nom de projet  valide.');
            setAlertColor('danger');
            setShowAlert(true);
            return;
        }


        const updatedDetails = { ...projectDetails, nomProjet: projectName, type };
        setProjectDetails(updatedDetails);
        setNextStep(true);
    };


    if (nextStep) {
        if (type === 'Kanban') {
            return <Step3 projectDetails={projectDetails} />;
        } else {
            return <Step2 projectDetails={projectDetails} />;
        }
    }

    const handleBack = () => {
        setGoBack(true);
    };

    if (goBack) {
        return <Step0 />;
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
                            <p className="mb-4" style={{ fontSize: "50px", fontWeight: 'bold' }}>Quel nom souhaitez-vous donner<br /> à votre projet ?</p>
                            <form onSubmit={handleSubmit} style={{ marginTop: '6rem' }}>
                                <FormGroup>
                                    <Row>
                                        <Col md="6" className="mx-auto">
                                            <div className="input-group">
                                                <Input
                                                    style={{ height: '50px' }}
                                                    placeholder="Saisissez le nom de votre Projet"
                                                    type="text"
                                                    value={projectName}
                                                    onChange={(e) => setProjectName(e.target.value)}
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
                                        <Button className="btn-fill ml-2" color={color} type="submit">
                                            Suivant
                                        </Button>
                                    </Col>
                                </Row>
                            </form>
                        </div>
                    </div>
                    <FixedPlugin2 color={color} handleBgClick={changeColor} />
                </React.Fragment>
            )}
        </ButtonColorContext.Consumer>
    );
}


export default Step1;
