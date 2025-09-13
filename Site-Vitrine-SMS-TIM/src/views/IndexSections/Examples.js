/*!

=========================================================
* BLK Design System React - v1.2.2
=========================================================

* Product Page: https://www.creative-tim.com/product/blk-design-system-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)
* Licensed under MIT (https://github.com/creativetimofficial/blk-design-system-react/blob/main/LICENSE.md)

* Coded by Creative Tim

=========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

*/
import React from "react";
import { Link } from "react-router-dom";
// reactstrap components
import { Button, Container, Row, Col,Card } from "reactstrap";

export default function Examples() {
  return (
    <div className="section section-examples" data-background-color="black">
      <img alt="..." className="path" src={require("assets/img/path1.png")} />
      <div className="space-50" />
      <Container className="text-center">
        <Row>
          <Col sm="6">
            <Card>
            <Link to="landing-page">
              <img
                alt="..."
                className="img-raised"
                src={require("assets/img/img6.png")}
              />
            </Link>
            <p>
            <div className="d-flex align-items-center">
            <i className="tim-icons icon-check-2" style={{ fontSize: 36, color: '#007bff' }} />
    </div>
    <div className="d-flex align-items-center">
    <h3>     Gestion des tâches</h3>
    </div>           
         

Les tâches dans SMS TIM contiennent les informations dont vous avez besoin pour comprendre en temps réel l'état d'avancement des activités de développement ou de tickets connexes,
 par exemple. Intégrez des données provenant d'applications populaires.
                  </p>
   
            </Card>
          </Col>
          <Col sm="6">
            <Card>
            <Link to="landing-page">
              <img
                alt="..."
                className="img-raised"
                src={require("assets/img/img7.png")}
              />
            </Link>
            <p>
            <div className="d-flex align-items-center">
            <i className="tim-icons icon-bullet-list-67" style={{ fontSize: 36, color: '#007bff' }} />

    </div>
    <div className="d-flex align-items-center">
    <h3>   Tableaux de Kanban projet</h3>
    </div>           
  
Suivez l'état des tâches de chacun à chaque étape du workflow. Découvrez comment le travail est réparti au sein de l'équipe,
 les tâches encore en cours et les prochaines étapes à suivre.
                  </p>
           
            </Card>
          </Col>
          <Col sm="6">
            <Card>
            <Link to="landing-page">
              <img
                alt="..."
                className="img-raised"
                src={require("assets/img/img5.png")}
              />
            </Link>
            <p>
            <div className="d-flex align-items-center">
            <i className="tim-icons icon-calendar-60" style={{ fontSize: 36, color: '#007bff' }} />
    </div>
    <div className="d-flex align-items-center">
    <h3> Calendrier</h3>
    </div>           
         
Utilisez la vue Calendrier  pour visualiser rapidement le travail au fil du temps
 et lacapacité des équipes à respecter toutes les échéances, ensemble.
                  </p>
          
            </Card>
          </Col>
        
          <Col sm="6">
  <Card>
    <Link to="profile-page">
      <img
        alt="..."
        className="img-raised"
        src={require("assets/img/img2.png")}
      />
    </Link>
   
    <div className="d-flex align-items-center">
    <i className="tim-icons icon-chart-bar-32" style={{ fontSize: 36, color: '#007bff' }} />
    </div>
    <div className="d-flex align-items-center">
      <h3 className="ml-2"> Centralisez tout grâce aux tableaux de bord</h3>
    </div>
    <p>
   
Suivez les métriques les plus importantes pour votre équipe. Les dizaines de gadgets intégrés vous permettent de personnaliser aisément les tableaux
 de bord pour les équipes, les parties prenantes et la direction.
    </p>
   

  </Card>
</Col>
        </Row>
      </Container>
    </div>
  );
}