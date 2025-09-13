import React, { useState,useEffect } from "react";
import { Card, CardHeader, CardBody, CardTitle, Row, Col} from "reactstrap";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";

import axios from 'axios';
import { useParams } from 'react-router-dom';


// Définissez le composant Calendar
function Map() {

const { projectId } = useParams();
  const [tickets, setTickets] = useState([]);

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
  const [view] = useState("month");

  const events = tickets.map((ticket) => ({
    title: ticket.description,
    start: new Date(ticket.dateDebut),
    end: new Date(ticket.dateFin),
  }));
  
  

  // Rendez le composant
  return (
    <>
      <div className="content">
        <Row>
          <Col xs="12">
            <Card  >
              <CardHeader>
                <CardTitle tag="h3" className="text-center mb-4">CHRONOLOGIE</CardTitle>
              
              </CardHeader>
              <CardBody>
                <div style={{
                  position: "sticky",
                  top: 0,
                  zIndex: 1000,
                }}>
                  <Calendar
                    localizer={momentLocalizer(moment)}
                    events={events}  
                    views={['day', 'week', 'month']}
                    startAccessor="start"
                    endAccessor="end"
                    defaultView={view}
                    style={{ height: 500 }}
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

export default Map;
