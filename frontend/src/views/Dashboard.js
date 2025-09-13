import React, { useEffect, useState } from "react";
import { Bar, Doughnut } from "react-chartjs-2";
import { useParams, useLocation } from 'react-router-dom';
import axios from 'axios';
import moment from 'moment';

import {
 
  Card,
  CardHeader,
  CardBody,
  CardTitle,
  Table,
  Row,
  Col,
} from "reactstrap";

import {
  
  chart1_2_options,
} from "variables/charts.js";

function Dashboard() {
  const [bigChartData, setbigChartData] = useState("data1");
  const { projectId } = useParams();
  const [assignedTickets, setAssignedTickets] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [epics, setEpics] = useState([]);
  const [projects, setProjects] = useState([]);
  const [sprints, setSprints] = useState([]);
  
  const [ticketStatusData, setTicketStatusData] = useState({
    labels: [],
    datasets: [{
      label: '',
      data: []
    }]
  });

  const location = useLocation();
  const [userEmail, setUserEmail] = useState('');
  const [sprintDatas, setSprintData] = useState([]);
  const [bugIncidentsData, setBugIncidentsData] = useState({
    labels: [],
    datasets: [{
      label: 'Bugs',
      data: [],
      backgroundColor: 'rgba(255, 0, 0, 0.5)',
      borderColor: 'rgba(255, 0, 0, 1)',
      borderWidth: 1
    }]
  });

  useEffect(() => {
    const cachedUserEmail = localStorage.getItem('userEmail');
    if (cachedUserEmail) {
      setUserEmail(cachedUserEmail);
    } else {
      setUserEmail(location.state?.userEmail);
      localStorage.setItem('userEmail', location.state?.userEmail);
    }
  }, [location]);

  useEffect(() => {
    const fetchTickets = async () => {
      console.log("projectId:", projectId);
      try {
        const response = await axios.get(`http://localhost:8080/api/projets/${projectId}/sprints`);
        const sprints = response.data;
        console.log("Fetched sprints:", sprints);
        const ticketsData = [];
        const epicsData = [];
        for (const sprint of sprints) {
          const epicsResponse = await axios.get(`http://localhost:8080/api/sprints/sprints/${sprint.idSprint}`);
          const epics = epicsResponse.data;
          console.log("Fetched epics for sprint", sprint.idSprint, ":", epics);
          epicsData.push(...epics);
          for (const epic of epics) {
            const ticketsResponse = await axios.get(`http://localhost:8080/api/epics/epics/${epic.idEpic}`);
            const tickets = ticketsResponse.data;
            console.log("Fetched tickets for epic", epic.idEpic, ":", tickets);
            ticketsData.push(...tickets);
          }
        }
        setTickets(ticketsData);
        setSprints(sprints);
        setEpics(epicsData);
        const sprintsData = processTicketData(ticketsData, sprints, epicsData);
        setSprintData(sprintsData);
        processBugIncidentsData(ticketsData);
      } catch (error) {
        console.error("Erreur lors de la récupération des tickets !", error);
      }
    };
    fetchTickets();
  }, [projectId]);

  useEffect(() => {
    console.log("Dashboard Project ID:", projectId);
  }, [projectId]);

  const fetchProjectsByEmail = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/projets/membre/${userEmail}`);
      console.log('Fetched Projects:', response.data);
      setProjects(response.data);
    } catch (error) {
      console.error("Error fetching projects by email", error);
    }
  };

  useEffect(() => {
    if (userEmail) {
      fetchProjectsByEmail();
    }
  }, [userEmail]);

  const setBgChartData = (name) => {
    setbigChartData(name);
  };

  useEffect(() => {
    const fetchAssignedTickets = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/api/tickets/assigned/${userEmail}`);
        setAssignedTickets(response.data);
      } catch (error) {
        console.error("Error fetching assigned tickets", error);
      }
    };
    if (userEmail) {
      fetchAssignedTickets();
    }
  }, [userEmail]);

  useEffect(() => {
    const processTicketData = (tickets) => {
      const ticketStatusCounts = {
        toDo: 0,
        InProgress: 0,
        Done: 0
      };

      tickets.forEach(ticket => {
        switch (ticket.status) {
          case "ToDo":
            ticketStatusCounts.toDo++;
            break;
          case "InProgress":
            ticketStatusCounts.InProgress++;
            break;
          case "Done":
            ticketStatusCounts.Done++;
            break;
          default:
            break;
        }
      });

      console.log("Processed ticket data:", ticketStatusCounts);

      setTicketStatusData({
        labels: ["ToDo", "InProgress", "Done"],
        datasets: [{
          data: [
            ticketStatusCounts.toDo,
            ticketStatusCounts.InProgress,
            ticketStatusCounts.Done
          ],
          backgroundColor: ["#fbc658", "#34c38f", "#4acccd"]
        }]
      });
    };

    if (tickets.length > 0) {
      processTicketData(tickets);
    }
  }, [tickets]);

  useEffect(() => {
    console.log("Tickets state:", tickets);
  }, [tickets]);

  const doughnutChartOptions = {
    maintainAspectRatio: false,
    responsive: true,
    legend: {
      display: true,
    },
  };

  const processTicketData = (tickets, sprints, epics) => {
    if (!sprints || !epics) {
      return [];
    }
    const velocityData = sprints.map(sprint => {
      const sprintEpics = epics.filter(epic => epic.sprintId === sprint.idSprint);
      let commitment = 0;
      let completed = 0;

      sprintEpics.forEach(epic => {
        const epicTickets = tickets.filter(ticket => ticket.epicId === epic.idEpic) || [];
        epicTickets.forEach(ticket => {
          if (ticket.status === 'ToDo' || ticket.status === 'InProgress') {
            commitment++;
          } else if (ticket.status === 'Done') {
            completed++;
          }
        });
      });

      return {
        sprintName: sprint.nomSprint,
        commitment,
        completed
      };
    });

    console.log("Processed velocity data:", velocityData);
    return velocityData;
  };

  const sprintData = processTicketData(tickets, sprints, epics);

  const processBugIncidentsData = (tickets) => {
    const bugTickets = tickets.filter(ticket => ticket.type === 'bug');
    const monthlyBugCounts = {};

    bugTickets.forEach(ticket => {
      const startMonth = moment(ticket.dateDebut).format('YYYY-MM');
      const endMonth = moment(ticket.dateFin).format('YYYY-MM');

      if (!monthlyBugCounts[startMonth]) {
        monthlyBugCounts[startMonth] = 0;
      }
      if (!monthlyBugCounts[endMonth]) {
        monthlyBugCounts[endMonth] = 0;
      }

      monthlyBugCounts[startMonth]++;
      if (startMonth !== endMonth) {
        monthlyBugCounts[endMonth]++;
      }
    });

    const labels = Object.keys(monthlyBugCounts);
    const data = Object.values(monthlyBugCounts);

    setBugIncidentsData({
      labels,
      datasets: [{
        label: 'Bugs',
        data,
        backgroundColor: 'rgba(255, 0, 0, 0.5)',
        borderColor: 'rgba(255, 0, 0, 1)',
        borderWidth: 1
      }]
    });
  };

  useEffect(() => {
    if (tickets.length > 0) {
      processBugIncidentsData(tickets);
    }
  }, [tickets]);

  let chartExample3 = {
    data: (canvas) => {
      let ctx = canvas.getContext("2d");
      let gradientStroke = ctx.createLinearGradient(0, 230, 0, 50);
      gradientStroke.addColorStop(1, "rgba(72,72,176,0.1)");
      gradientStroke.addColorStop(0.4, "rgba(72,72,176,0.0)");
      gradientStroke.addColorStop(0, "rgba(119,52,169,0)");

      return {
        labels: sprintData.map(sprint => sprint.sprintName),
        datasets: [
          {
            label: "Commitment",
            fill: true,
            backgroundColor: gradientStroke,
            borderColor: "#d048b6",
            borderWidth: 2,
            borderDash: [],
            borderDashOffset: 0.0,
            pointBackgroundColor: "#d048b6",
            pointBorderColor: "rgba(255,255,255,0)",
            pointHoverBackgroundColor: "#d048b6",
            pointBorderWidth: 20,
            pointHoverRadius: 4,
            pointHoverBorderWidth: 15,
            pointRadius: 4,
            data: sprintData.map(sprint => sprint.commitment),
          },
          {
            label: "Completed",
            fill: true,
            backgroundColor: gradientStroke,
            borderColor: "#fbc658",
            borderWidth: 2,
            borderDash: [],
            borderDashOffset: 0.0,
            pointBackgroundColor: "#fbc658",
            pointBorderColor: "rgba(255,255,255,0)",
            pointHoverBackgroundColor: "#fbc658",
            pointBorderWidth: 20,
            pointHoverRadius: 4,
            pointHoverBorderWidth: 15,
            pointRadius: 4,
            data: sprintData.map(sprint => sprint.completed),
          },
        ],
      };
    },
    options: chart1_2_options,
  };


  return (
    <>
      <div className="content">
       
        <Row>
        <Col lg="4">
            <Card className="card-chart">
              <CardHeader>
                <CardTitle tag="h3">
                  <i className="tim-icons icon-bell-55 text-primary" /> Diagramme des incidents
                </CardTitle>
              </CardHeader>
              <CardBody>
                <div className="chart-area">
                  <Bar data={bugIncidentsData} />
                </div>
              </CardBody>
            </Card>
          </Col>
          <Col lg="4">
          <Card className="card-chart">
            <CardHeader>
              <CardTitle tag="h3">
                <i className="tim-icons icon-chart-pie-36 text-primary" />{" "}
                Diagramme de Vélocité
              </CardTitle>
            </CardHeader>
            <CardBody>
              <div className="chart-area">
                <Bar
                  data={chartExample3.data}
                  options={chartExample3.options}
                />
              </div>
            </CardBody>
          </Card>
        </Col>
          <Col lg="4">
            <Card className="card-chart">
              <CardHeader>
                <CardTitle tag="h3">
                  <i className="tim-icons icon-chart-pie-36 text-success" /> Tâches terminées
                </CardTitle>
              </CardHeader>
              <CardBody>
                <div className="chart-area">
                  <Doughnut
                    data={ticketStatusData}
                    options={doughnutChartOptions}
                  />
                </div>
              </CardBody>
            </Card>
          </Col>
        </Row>
        <Row>
          <Col lg="6" md="12">
            <Card style={{ overflow: "hidden" }}>
              <CardHeader>
                <CardTitle tag="h3">
                  <i className="tim-icons icon-vector text-success" /> Qui me sont assignés
                </CardTitle>
              </CardHeader>
              <CardBody>
                <Table className="tablesorter" responsive>
                  <thead className="text-primary">
                    <tr>
                      <th>Description du ticket</th>
                      <th>Date de Debut</th>
                      <th>Date de fin</th>
                      <th>Statut</th>
                      <th>Priorité</th>

                    </tr>
                  </thead>
                  <tbody>
                    {assignedTickets && assignedTickets.length > 0 ? (
                      assignedTickets.map(ticket => (
                        <tr key={ticket.id}>
                          <td>{ticket.description}</td>
                          <td>{new Date(ticket.dateDebut).toLocaleDateString()}</td>
                          <td>{new Date(ticket.dateFin).toLocaleDateString()}</td>
                          <td>{ticket.status}</td>
                          <td>{ticket.priority}</td>


                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="3" className="text-center">Aucun ticket assigné trouvé</td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </CardBody>
            </Card>
          </Col>
          <Col lg="6" md="12">
  <Card style={{ overflow: "hidden" }}>
    <CardHeader>
      <CardTitle tag="h3">
        <i className="tim-icons icon-atom text-success" /> Projets
      </CardTitle>
    </CardHeader>
    <CardBody>
      <Table className="tablesorter" responsive>
        <thead className="text-primary">
          <tr>
            <th>Nom</th>
            <th>Responsable</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          {projects && projects.length > 0 ? (
            projects.map(project => (
              <tr key={project.id}>
                <td>{project.nomProjet}</td>
                <td>
                  {project.type === 'Kanban' ? (
                    // Si le projet est de type Kanban, affiche rien dans le responsable
                    <p className="text-muted">C'est un projet Kanban</p>
                  ) : (
                    // Si le projet est de type Scrum, affiche le mail du Scrum Master
                    project.membres && Array.isArray(project.membres) ? (
                      project.membres.map((membre, index) => (
                        membre.role === 'scrum_master' ? (
                          <div key={index} className="d-flex align-items-center">
                          <i className="tim-icons icon-badge mr-2 text-primary" /> {/* Utilisez une icône ou un badge pour représenter le Scrum Master */}
                          <p><strong>{membre.email}</strong></p>
                        </div>
                        ) : null
                      ))
                    ) : (
                      <p className="text-muted">No Scrum Master found</p>
                    )
                  )}
                </td>
                <td>{project.type}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" className="text-center">Aucun projet trouvé</td>
            </tr>
          )}
        </tbody>
      </Table>
    </CardBody>
  </Card>
</Col>

        </Row>
      </div>
    </>
  );
}

export default Dashboard;
