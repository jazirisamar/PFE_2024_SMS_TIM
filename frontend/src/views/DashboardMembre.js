import React, { useEffect, useState } from "react";
import classNames from "classnames";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import { useParams,useLocation } from 'react-router-dom';
import axios from 'axios';

import {
  Button,
  ButtonGroup,
  Card,
  CardHeader,
  CardBody,
  CardTitle,
  Table,
  Row,
  Col,
} from "reactstrap";

import {
  chartExample1,
  chartExample2,
  chartExample3,
  chartExample4,
} from "variables/charts.js";

function Dashboard() {
  const [bigChartData, setbigChartData] = useState("data1");
  const { projectId } = useParams();
  const [assignedTickets, setAssignedTickets] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [projects, setProjects] = useState([]);
  
  const [ticketStatusData, setTicketStatusData] = useState({
    labels: [],
    datasets: [{
      label: '',
      data: []
    }]
  });
  const location = useLocation();
  const userEmail = location.state?.userEmail;
  useEffect(() => {
    const fetchTickets = async () => {
      console.log("projectId:", projectId);
      try {
        const response = await axios.get(`http://localhost:8080/api/projets/${projectId}/sprints`);
        const sprints = response.data;
        console.log("response data:", response.data);
        const ticketsData = [];
        for (const sprint of sprints) {
          const epicsResponse = await axios.get(`http://localhost:8080/api/sprints/sprints/${sprint.idSprint}`);
          const epics = epicsResponse.data;
          console.log("response data:", epicsResponse.data);
          for (const epic of epics) {
            const ticketsResponse = await axios.get(`http://localhost:8080/api/epics/epics/${epic.idEpic}`);
            const tickets = ticketsResponse.data;
            console.log("response data:", ticketsResponse.data);
            ticketsData.push(...tickets);
          }
        }
        setTickets(ticketsData);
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
        ticketStatusCounts[ticket.status]++;
      });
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

  const doughnutChartOptions = {
    maintainAspectRatio: false,
    responsive: true,
    legend: {
      display: true,
    },
  };

  return (
    <>
      <div className="content">
        <Row>
          <Col xs="12">
            <Card className="card-chart">
              <CardHeader>
                <Row>
                  <Col className="text-left" sm="6">
                    <h5 className="card-category">Progression du sprint</h5>
                    <CardTitle tag="h2">Performance</CardTitle>
                  </Col>
                  <Col sm="6">
                    <ButtonGroup
                      className="btn-group-toggle float-right"
                      data-toggle="buttons"
                    >
                      <Button
                        tag="label"
                        className={classNames("btn-simple", {
                          active: bigChartData === "data1",
                        })}
                        color="info"
                        id="0"
                        size="sm"
                        onClick={() => setBgChartData("data1")}
                      >
                        <span className="d-none d-sm-block d-md-block d-lg-block d-xl-block">
                          Semaines
                        </span>
                        <span className="d-block d-sm-none">
                          <i className="tim-icons icon-single-02" />
                        </span>
                      </Button>
                      <Button
                        color="info"
                        id="1"
                        size="sm"
                        tag="label"
                        className={classNames("btn-simple", {
                          active: bigChartData === "data2",
                        })}
                        onClick={() => setBgChartData("data2")}
                      >
                        <span className="d-none d-sm-block d-md-block d-lg-block d-xl-block">
                          Mois
                        </span>
                        <span className="d-block d-sm-none">
                          <i className="tim-icons icon-gift-2" />
                        </span>
                      </Button>
                      <Button
                        color="info"
                        id="2"
                        size="sm"
                        tag="label"
                        className={classNames("btn-simple", {
                          active: bigChartData === "data3",
                        })}
                        onClick={() => setBgChartData("data3")}
                      >
                        <span className="d-none d-sm-block d-md-block d-lg-block d-xl-block">
                          Trimestres
                        </span>
                        <span className="d-block d-sm-none">
                          <i className="tim-icons icon-tap-02" />
                        </span>
                      </Button>
                    </ButtonGroup>
                  </Col>
                </Row>
              </CardHeader>
              <CardBody>
                <div className="chart-area">
                  <Line
                    data={chartExample1[bigChartData]}
                    options={chartExample1.options}
                  />
                </div>
              </CardBody>
            </Card>
          </Col>
        </Row>
        <Row>
          <Col lg="4">
            <Card className="card-chart">
              <CardHeader>
                <CardTitle tag="h3">
                  <i className="tim-icons icon-bell-55 text-danger" /> Graphique des Incidents
                </CardTitle>
              </CardHeader>
              <CardBody>
                <div className="chart-area">
                  <Line
                    data={chartExample2.data}
                    options={chartExample2.options}
                  />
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
       
      </div>
    </>
  );
}

export default Dashboard;
