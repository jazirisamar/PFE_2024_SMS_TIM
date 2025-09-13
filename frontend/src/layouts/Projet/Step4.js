import React, { useState, useEffect } from "react";
import { Button } from "reactstrap";
import { FaCheck } from "react-icons/fa";
import "./Step4.css";
import axios from "axios";
import { Link } from "react-router-dom";

function Step4({ projectDetails, scrumMasterEmail, developmentTeam }) {
    const [showCheck, setShowCheck] = useState(false);
    const [showMessage, setShowMessage] = useState(false);
    const [showButton, setShowButton] = useState(false);
    const [projectId, setProjectId] = useState(null);

    const registerProject = async () => {
        try {
            // Register the project
            
            const response = await axios.post('http://localhost:8080/api/projets/insert', {
                nomProjet: projectDetails.nomProjet,
                cleProjet: projectDetails.cleProjet,
                type: projectDetails.type,
            });

            const newProjectId = response.data.id;
            setProjectId(newProjectId);

            // Register Scrum Master
            await axios.post(`http://localhost:8080/api/projets/${newProjectId}/ScrumMaster/register`, {
                email: scrumMasterEmail,
            }, {
                params: {
                    role: "scrum_master"
                },
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            // Register Development Team
            const emailList = developmentTeam.split(/[,\s]+/).filter(email => email.trim() !== '');
            await axios.post(`http://localhost:8080/api/projets/${newProjectId}/membres/register`, emailList, {
                params: {
                    role: projectDetails.type === "Scrum" ? "member_scrum" : "member_kanban"
                },
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            console.log('Projet, Scrum Master et membres de l\'équipe de développement ajoutés avec succès.');
        } catch (error) {
            console.error("Erreur lors de l'enregistrement du projet ou des membres :", error);
        }
    };

    const handleButtonClick = async () => {
        if (!projectId) {
            await registerProject();
            // Register Scrum Master and Development Team after project is registered
            // Code for registering Scrum Master and Development Team here
        }
    };

    useEffect(() => {
        // Set up timers for animations
        const checkTimer = setTimeout(() => setShowCheck(true), 500);
        const messageTimer = setTimeout(() => setShowMessage(true), 1000);
        const buttonTimer = setTimeout(() => setShowButton(true), 1500);

        return () => {
            clearTimeout(checkTimer);
            clearTimeout(messageTimer);
            clearTimeout(buttonTimer);
        };
    }, []);

    return (
        <div className="content d-flex justify-content-center align-items-center">
            <div className="text-center" style={{ marginTop: '10rem' }}>
                <div className={showCheck ? "check-animation show" : "check-animation"}>
                    <FaCheck className="check-icon" />
                </div>
                <p className={showMessage ? "mb-4 success-message show" : "mb-4 success-message"} style={{ fontSize: "50px", fontWeight: 'bold' }}>C'est Terminé !</p>
                <Link to="/mesProjets">
                    <Button onClick={handleButtonClick} className={showButton ? "btn-fill success-button show" : "btn-fill success-button"} color="primary">
                        Cliquez ici pour accéder à vos projets
                    </Button>
                </Link>
            </div>
        </div>
    );
}

export default Step4;

