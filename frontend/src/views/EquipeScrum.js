import { useContext, useEffect, useState } from "react";
import FixedPlugin2 from "components/FixedPlugin/FixedPlugin2.js";
import { ButtonColorContext } from "contexts/ButtonColorContext";
import React from "react";
import {
  Card,
  CardHeader,
  CardBody,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  UncontrolledDropdown,
  Table,
  Row,
  Col,
} from "reactstrap";
import { useParams } from "react-router-dom";

function Equipe() {
  const { color, changeColor } = useContext(ButtonColorContext);
  const [members, setMembers] = useState([]);
  const { projectId } = useParams();
  const img= require("assets/img/img.jpg") ;
 

  useEffect(() => {
    const fetchProjectMembers = async () => {
      try {
        if (!projectId) return; // Vérifiez si projectId est défini
        console.log(projectId);

        // Requête pour récupérer les détails du projet
        const projectResponse = await fetch(`http://localhost:8080/api/projets/${projectId}`);
        const projectData = await projectResponse.json();

        // Requête pour récupérer les membres du projet
        const membersData = await Promise.all(projectData.membres.map(async (dbRef) => {
          const memberResponse = await fetch(`http://localhost:8080/api/membres/${dbRef.id}`);
          return memberResponse.json();
        }));
        
        setMembers(membersData);
      } catch (error) {
        console.error("Error fetching project members:", error);
      }
    };

    fetchProjectMembers(); // Appel de la fonction fetchProjectMembers
  }, [projectId]);

  const renderMemberCard = (member) => {
    return (
      <tr key={member.id}>
        <td>
          <div className="photo">
            <img src={img} alt={`${member.name}'s avatar`} />
          </div>
        </td>
        
        <td>
          <p className="text-muted">{member.email}</p>
        </td>
        <td>
          <p className="text-muted">{member.role}</p>
        </td>
        <td className="td-actions text-right">
          {/* Actions pour chaque membre */}
        </td>
      </tr>
    );
  };

  return (
    <>
      <div className="content align-items-center">
        <Row>
          <Col xs={12} >
            <Card className="card-tasks">
              <CardHeader>
                <h6 className="title d-inline">Équipe de projet</h6>
                <UncontrolledDropdown>
                  <DropdownToggle
                    caret
                    className="btn-icon"
                    color="link"
                    data-toggle="dropdown"
                    type="button"
                  >
                    <i className="tim-icons icon-settings-gear-63" />
                  </DropdownToggle>
                  <DropdownMenu aria-labelledby="dropdownMenuLink" right>
                    <DropdownItem href="#pablo" onClick={(e) => e.preventDefault()}>
                      Action
                    </DropdownItem>
                    <DropdownItem href="#pablo" onClick={(e) => e.preventDefault()}>
                      Another action
                    </DropdownItem>
                    <DropdownItem href="#pablo" onClick={(e) => e.preventDefault()}>
                      Something else
                    </DropdownItem>
                  </DropdownMenu>
                </UncontrolledDropdown>
              </CardHeader>
              <CardBody>
                <div className="table-full-width table-responsive">
                  <Table>
                    <thead>
                      <tr>
                        <th>    </th>
                        <th>Email</th>
                        <th>Rôle</th>
                      </tr>
                    </thead>
                    <tbody>
                      {members.map((member) => renderMemberCard(member))}
                    </tbody>
                  </Table>
                </div>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </div>
      <FixedPlugin2 color={color} handleBgClick={changeColor} />
    </>
  );
}

export default Equipe;
