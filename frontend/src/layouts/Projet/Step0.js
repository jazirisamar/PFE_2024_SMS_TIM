import React, { useState } from "react";
import { Button } from "reactstrap";
import FixedPlugin2 from "components/FixedPlugin/FixedPlugin2.js";
import { ButtonColorContext } from "contexts/ButtonColorContext";
import Step1 from "./Step1";
import { FaTasks, FaClipboardCheck } from "react-icons/fa"; 


function Step0() {
  

    const [projectDetails, setProjectDetails] = useState({});
    const [nextStep, setNextStep] = useState(false);
    const [type, setType] = useState(''); // Define the 'type' state variable

    const handleSelectType = (selectedType) => { // Pass 'selectedType' as an argument
        setType(selectedType); // Set the 'type' state variable with the selected type
        setProjectDetails(prevDetails => ({ ...prevDetails, type: selectedType })); // Update projectDetails with the selected type
        setNextStep(true);
    };

        if (nextStep) {
            return <Step1 projectType={type} projectDetails={projectDetails} />;
        }
            



    return (
        <ButtonColorContext.Consumer>
            {({ color, changeColor }) => (
                <React.Fragment>
                    <div className="content d-flex justify-content-center align-items-center">
                        <div className="text-center" style={{ marginTop: '10rem' }}>
                            <p className="mb-4" style={{ fontSize: "60px", fontWeight: 'bold' }}>Choisissez le type de votre projet</p>
                            <Button className="mr-2" color={color}  w onClick={() => handleSelectType('Scrum')}>
                                <FaTasks size={20} style={{ marginRight: '1rem' }} /> Scrum
                            </Button>
                            <p className="lead" style={{ fontSize: "1.2rem", color: "#666" }}>
                                Scrum est une méthodologie agile pour la gestion de projets, <br/>axée sur la collaboration, l'adaptabilité et la livraison incrémentielle.
                            </p>                            
                            <Button color={color}  style={{ marginTop: '4rem', fontWeight: 'bold' }} onClick={() => handleSelectType('Kanban')}>
                                <FaClipboardCheck size={20} style={{ marginRight: '1rem' }} /> Kanban
                            </Button>

                            <p className="lead" style={{ fontSize: "1.2rem", color: "#666" }}>
                                Kanban est un système de gestion de projet visuel qui vous permet <br/>de visualiser et d'optimiser le flux de travail.
                            </p>
                            <hr className="mt-4 mb-4" />
                        </div>
                    </div>
                    <FixedPlugin2 color={color} handleBgClick={changeColor} />
                </React.Fragment>
            )}
        </ButtonColorContext.Consumer>
    );
}

export default Step0;
