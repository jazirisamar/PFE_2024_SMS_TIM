
import React from "react";
// nodejs library that concatenates classes
// react plugin used to create charts
import { Line, Bar, Doughnut } from "react-chartjs-2";

import  { useEffect, useState } from "react";

// reactstrap components
import {
 
  Card,
  CardHeader,
  CardBody,
  CardTitle,

  Table,
  Row,
  Col,
} from "reactstrap";

// core components
import {
  chartExample2,
  chartExample3,
  chartExample4,
} from "variables/charts.js";

function Dashboard(props) {
  
  const [projectId, setProjectId] = useState(null);

  useEffect(() => {
    const storedProjectId = sessionStorage.getItem('projectId');
    if (storedProjectId) {
      setProjectId(storedProjectId);
      // Fetch the project details using the projectId if needed
    }
  }, []);

  
  
  return (
    <>
      <div className="content">
      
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
                  {/* Utilisez le composant Doughnut avec les données appropriées */}
                  <Doughnut
                    data={chartExample4.pieChartData}
                    options={chartExample4.pieChartOptions}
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
                      <th>Projet</th>
                      <th>Description du ticket</th>
                      <th>Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Projet A</td>
                      <td>Correction de bogue critique</td>
                      <td>En cours</td>
                    </tr>
                    <tr>
                      <td>Projet B</td>
                      <td>Implémentation de la fonctionnalité XYZ</td>
                      <td>À faire</td>
                    </tr>
                    <tr>
                      <td>Projet c</td>
                      <td>Implémentation de la fonctionnalité XYZ</td>
                      <td>À faire</td>
                    </tr>
                    <tr>
                      <td>Projet D</td>
                      <td>Test et validation des fonctionnalités</td>
                      <td>Terminé</td>
                    </tr>
                    <tr>
                      <td>Projet E</td>
                      <td>Implémentation de la fonctionnalité XYZ</td>
                      <td>À faire</td>
                    </tr>
                    <tr>
                      <td>Projet F</td>
                      <td>Implémentation de la fonctionnalité XYZ</td>
                      <td>À faire</td>
                    </tr>
                    <tr>
                      <td>Projet G</td>
                      <td>Implémentation de la fonctionnalité XYZ</td>
                      <td>À faire</td>
                    </tr>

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
                    <tr>
                      <td>Niger</td>
                      <td>Dakota Rice</td>
                      <td>SRUM</td>
                    </tr>
                    <tr>
                      <td>Minerva Hooper</td>
                      <td>Curaçao</td>
                      <td>SCRUM</td>
                    </tr>
                    <tr>
                      <td>Sage Rodriguez</td>
                      <td>Netherlands</td>
                      <td>KANBAN</td>
                    </tr>
                    <tr>
                      <td>Philip Chaney</td>
                      <td>Korea, South</td>
                      <td>KANBAN</td>
                    </tr>
                    <tr>
                      <td>Doris Greene</td>
                      <td>Malawi</td>
                      <td>SCRUM</td>
                    </tr>
                    <tr>
                      <td>Mason Porter</td>
                      <td>Chile</td>
                      <td>SCRUM</td>
                    </tr>
                    <tr>
                      <td>Jon Porter</td>
                      <td>Portugal</td>
                      <td>KANBAN</td>
                    </tr>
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
