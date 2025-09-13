import React, { useState } from 'react';
import {
  Card,
  CardHeader,
  CardBody,
  CardTitle,
  CardText,
  Row,
  Col,
  Collapse,
  Button,
} from 'reactstrap';
import { FaUser, FaCalendarAlt, FaExclamationCircle, FaCheckCircle, FaCaretDown, FaCaretRight } from 'react-icons/fa';

function Tables() {
  // Données de démonstration pour les épics et les tickets
  const epics = [
    {
      id: 1,
      name: "Epic 1",
      tasks: [
        { id: 1, task: "Task 1", assignee: "John", dueDate: "2024-04-30", priority: "High", status: "In Progress", comments: "Some comments" },
        { id: 2, task: "Task 2", assignee: "Alice", dueDate: "2024-05-05", priority: "Medium", status: "To Do", comments: "No comments" },
      ]
    },
    {
      id: 2,
      name: "Epic 2",
      tasks: [
        { id: 1, task: "Task 1", assignee: "John", dueDate: "2024-04-30", priority: "High", status: "In Progress", comments: "Some comments" },
        { id: 2, task: "Task 2", assignee: "Alice", dueDate: "2024-05-05", priority: "Medium", status: "To Do", comments: "No comments" },
      ]
    },
  ];

  // State pour gérer l'état des dropdowns pour les epics
  const [openEpicId, setOpenEpicId] = useState(null);

  // Fonction pour ouvrir ou fermer le dropdown d'un epic
  const toggleEpic = (epicId) => {
    setOpenEpicId((prevId) => (prevId === epicId ? null : epicId));
  };

  // Fonction pour générer une couleur de fond aléatoire
  const randomColor = () => {
    const colors = ['#EAD2E8', '#D4A5CF', '#BF77B5', '#A8499B', '#930A81', '#7D076C', '#670558'];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  return (
    <div className="content">
      <Row>
        <Col md="12">
          {epics.map((epic) => (
            <Card key={epic.id} className="mb-4" style={{ boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)' }}>
              <CardHeader className="text-white" style={{ cursor: 'pointer', background: randomColor(), borderBottom: '1px solid rgba(255, 255, 255, 0.2)' }}>
                <Button
                  color="link"
                  onClick={() => toggleEpic(epic.id)}
                  className="text-white d-flex justify-content-between align-items-center"
                >
                  <CardTitle tag="h4" style={{ margin: '0' }}>{epic.name}</CardTitle>
                  {openEpicId === epic.id ? <FaCaretDown /> : <FaCaretRight />}
                </Button>
              </CardHeader>
              <Collapse isOpen={openEpicId === epic.id}>
                <CardBody>
                  <Row>
                    {epic.tasks.map((task) => (
                      <Col md="6" key={task.id}>
                        <Card className="mb-3" style={{ borderRadius: '0', boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)' }}>
                          <CardBody>
                            <CardText>
                              <h6 className="mb-2">{task.task}</h6>
                              <p><FaUser /> Assigné à: {task.assignee}</p>
                              <p><FaCalendarAlt /> Date échéance: {task.dueDate}</p>
                              <p><FaExclamationCircle /> Priorité: {task.priority}</p>
                              <p><FaCheckCircle /> Statut: {task.status}</p>
                              <p>Commentaires: {task.comments}</p>
                            </CardText>
                          </CardBody>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                </CardBody>
              </Collapse>
            </Card>
          ))}
        </Col>
      </Row>
    </div>
  );
}

export default Tables;
