import { useContext } from "react";

import FixedPlugin2 from "components/FixedPlugin/FixedPlugin2.js";
import { ButtonColorContext } from "contexts/ButtonColorContext";
import React from "react";
import {
  Button,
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
  UncontrolledTooltip,
} from "reactstrap";





function Equipe() {
  const { color, changeColor } = useContext(ButtonColorContext);

  // Dummy data for testing
  const handleEditmember = (projectId) => {
    // Implémentez la logique pour l'édition du projet ici
    console.log("Edition du projet avec l'ID :", projectId);
    
  };
  
  const handleAddmember = (projectId) => {
    // Implémentez la logique pour l'édition du projet ici
    console.log("Edition du projet avec l'ID :", projectId);
  };const handleDeletmember = (projectId) => {
    // Implémentez la logique pour l'édition du projet ici
    console.log("Edition du projet avec l'ID :", projectId);
  };

  // Function to render member cards
  const renderMemberCard = (member) => {
    return (
      <tr key={member.id}>
        <td>
          <div className="photo">
            <img src={member.img} alt={`${member.name}'s avatar`} />
          </div>
        </td>
        <td>
          <p className="text-muted">{member.id}</p>
        </td>
        <td>
          <p className="text-muted">{member.name}</p>
        </td>
        <td>
          <p className="text-muted">{member.mail}</p>
        </td>
        <td>
          <p className="text-muted">{member.role}</p>
        </td>
        <td className="td-actions text-right">
          <Button color="link" id={`tooltipEdit-${member.id}`} title="" type="button">
            <i className="tim-icons icon-pencil" />
          </Button>
          <UncontrolledTooltip delay={0} target={`tooltipEdit-${member.id}`} placement="right">
            Edit member
          </UncontrolledTooltip>
        </td>
        <td>
          <Button
            color="danger"
            id={`tooltipDelete-${member.id}`}
            title="Delete member"
            type="button"
            outline
            size="sm"
            className="btn-link btn-neutral btn-round btn-icon"
            onClick={() => handleEditmember(member.id)}
          >
            <i className="tim-icons icon-trash-simple" />
          </Button>
          <UncontrolledTooltip
            delay={0}
            target={`tooltipDelete-${member.id}`}
            placement="right"
            className="w-75"
            onClick={() => handleDeletmember(member.id)}
          >
            Edit member
          </UncontrolledTooltip>
        </td>
      </tr>
    );
  };
  

  const members = [
    { id: 1, name: "John Doe", img: require("assets/img/anime3.png") ,role:'scrum master ',mail :"example@gmailcom"},
    { id: 2, name: "Jane Smith", img: require("assets/img/anime6.png") ,role :"membre de l'équipe de devlopement",mail :"example@gmailcom" },
    { id: 3, name: "Alice Johnson", img: require("assets/img/anime3.png"),role :"membre de l'équipe de devlopement" ,mail :"example@gmailcom" },
    { id: 1, name: "John Doe", img: require("assets/img/anime6.png"),role :"membre de l'équipe de devlopement",mail :"example@gmailcom"  },
    { id: 2, name: "Jane Smith", img: require("assets/img/anime3.png") ,role :"membre de l'équipe de devlopement" ,mail :"example@gmailcom"},
    { id: 3, name: "Alice Johnson", img: require("assets/img/anime6.png") ,role :"membre de l'équipe de devlopement" ,mail :"example@gmailcom"},
    { id: 1, name: "John Doe", img: require("assets/img/anime6.png") ,role :"membre de l'équipe de devlopement"  ,mail :"example@gmailcom"},
    { id: 2, name: "Jane Smith", img: require("assets/img/anime3.png"),role :"membre de l'équipe de devlopement"  ,mail :"example@gmailcom"},
    { id: 3, name: "Alice Johnson", img: require("assets/img/anime6.png"),role :"membre de l'équipe de devlopement"  ,mail :"example@gmailcom"},
  ];

  return (
    <>
      <div className="content align-items-center">
        <Row>
          <Col xs={12} >
            <Card className="card-tasks">
              <CardHeader>
                <h6 className="title d-inline">Équipe de projet 1    </h6>
             
                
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
                      Anotheraction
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
                  <th> </th>
                      <th> member id </th> 
                  <th> member name</th>
                  <th> member mail </th>
                      <th> member role </th>
                     
                    <tbody>
                  
                  {members.map((member) => renderMemberCard(member))}
                  </tbody>
                  </Table>
                </div>
              </CardBody>
            </Card>
          </Col>
        </Row>
        <Button color="primary" className="btn-round d-flex align-items-center"  onClick={handleAddmember}>
      <i className="tim-icons icon-simple-add mr-2" /> 
      ajouter un membre
    </Button>
      </div>
      
      <FixedPlugin2 color={color} handleBgClick={changeColor} />
    </>
  );
}

export default Equipe;