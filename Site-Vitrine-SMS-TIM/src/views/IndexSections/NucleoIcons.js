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

import React from 'react';
import {
  Button,
  TabContent,
  TabPane,
  Container,
  Row,
  Col,
  Card,
  CardHeader,
  CardBody,
  Nav,
  NavItem,
  NavLink,
} from 'reactstrap';
import classnames from 'classnames';

export default function NucleoIcons() {
  const [iconTabs, setIconsTabs] = React.useState(1);

  return (
    <div className='section section-nucleo-icons'>
      <img alt='...' className='path' src={require('assets/img/path3.png')} />
      <Container>
        <Row className='justify-content-center'>
          <Col lg='8' md='12'>
            <div className='btn-wrapper'></div>
          </Col>
        </Row>
        <div className='blur-hover'>
          <a href='https://demos.creative-tim.com/blk-design-system-react/#/documentation/icons'>
            <div className='icons-container blur-item on-screen mt-5'>
              <Card>
                <CardHeader>
                  <Nav className='nav-tabs-info' role='tablist' tabs>
                    <NavItem>
                      {/* Empty NavItem for future use */}
                    </NavItem>
                    <NavItem>
                      {/* Empty NavItem for future use */}
                    </NavItem>
                    <NavItem>
                      {/* Empty NavItem for future use */}
                    </NavItem>
                  </Nav>
                </CardHeader>
                <CardBody>
                  <TabContent className='tab-space' activeTab={'link' + iconTabs}>
                    <TabPane tabId='link1'>
                      <Col sm='12'>
                        <img
                          alt='...'
                          className='img-raised'
                          src={require('assets/img/img13.png')}
                        />
                      </Col>
                    </TabPane>
                    <TabPane tabId='link2'>
                      <p>
                        Completely synergize resource taxing relationships via premier niche markets.
                        Professionally cultivate one-to-one customer service with robust ideas. <br />
                        <br />
                        Dynamically innovate resource-leveling customer service for state of the art
                        customer service.
                      </p>
                    </TabPane>
                    <TabPane tabId='link3'>
                      {/* Empty TabPane for future content */}
                    </TabPane>
                  </TabContent>
                </CardBody>
              </Card>
            </div>
            <span className='blur-hidden h5 text-primary'>
              Fonctionnalités de gestion de projets pour toutes les équipes
            </span>
          </a>
        </div>
      </Container>
    </div>
  );
}
