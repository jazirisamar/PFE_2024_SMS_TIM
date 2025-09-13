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
import { Link } from 'react-router-dom';
import {
  Button,
  NavItem,
  NavLink,
  Nav,
  Container,
  Row,
  Col,
  UncontrolledTooltip,
} from 'reactstrap';

export default function Footer() {
  return (
    <footer className='footer'>
      <Container>
        <Row>
          <Col className='ml-auto' md='4'>
            <Nav>
              <NavItem>
                <NavLink to='/' tag={Link}>
                  Home
                </NavLink>
              </NavItem>
              {/* Placeholder for future navigation items */}
            </Nav>
          </Col>
          
          <Col className='ml-auto' md='4'>
            <Link to='http://localhost:3000/inscription'>
              <Button className='btn-round' color='success' type='button'>
                Inscrire
              </Button>
            </Link>
            <Link to='http://localhost:3000/Login'>
              <Button className='btn-round' color='info' type='button'>
                Connecter
              </Button>
            </Link>
          </Col>
          
          <Col className='ml-auto' md='4'>
            <div className='icon icon-primary'>
              <i className='tim-icons icon-square-pin' />
            </div>
            <div className='description'>
              <h4 className='info-title'>Notre Localisation</h4>
              <p>
                Cyber Perk, Homet Sog, Djerba <br />
                Mednin, Tunisie <br />
              </p>
            </div>
            
            <div className='info info-horizontal'>
              <div className='icon icon-primary'>
                <i className='tim-icons icon-mobile' />
              </div>
              <div className='description'>
                <h4 className='info-title'>Appeler nous</h4>
                <p>
                  Michael Jordan <br />
                  +40 762 321 762 <br />
                  Mon - Fri, 8:00-22:00
                </p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
