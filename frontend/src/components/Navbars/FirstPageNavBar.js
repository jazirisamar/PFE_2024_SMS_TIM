import React, { useState, useEffect } from "react";
import classNames from "classnames";
import { Link, useNavigate } from "react-router-dom";
import {
  Button,
  Collapse,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  UncontrolledDropdown,
  Input,
  InputGroup,
  NavbarBrand,
  Navbar,
  NavLink,
  Nav,
  Container,
  Modal,
  NavbarToggler,
  ModalHeader,
  NavItem
} from "reactstrap";

function AdminNavbar(props) {
  const [collapseOpen, setCollapseOpen] = useState(false);
  const [modalSearch, setModalSearch] = useState(false);
  const [color, setColor] = useState("navbar-transparent");
  const [userMail, setUserMail] = useState('');
  const [confirmLogoutModal, setConfirmLogoutModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    window.addEventListener("resize", updateColor);
    const storedUserMail = localStorage.getItem('user');
    if (storedUserMail) {
      setUserMail(storedUserMail);
    }
    return () => window.removeEventListener("resize", updateColor);
  }, []);

  const updateColor = () => {
    if (window.innerWidth < 993 && collapseOpen) {
      setColor("bg-white");
    } else {
      setColor("navbar-transparent");
    }
  };

  const toggleCollapse = () => {
    if (collapseOpen) {
      setColor("navbar-transparent");
    } else {
      setColor("bg-white");
    }
    setCollapseOpen(!collapseOpen);
  };

  const toggleModalSearch = () => setModalSearch(!modalSearch);

  const toggleConfirmLogoutModal = () => setConfirmLogoutModal(!confirmLogoutModal);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('userEmail');
    navigate('/Login', { replace: true });
    window.location.reload(); // Forcer le rechargement pour réinitialiser l'état de l'application

  };

  return (
    <>
      <Navbar className={classNames("navbar-absolute", color)} expand="lg">
        <Container fluid>
          <div className="navbar-wrapper">
            <div className={classNames("navbar-toggle d-inline", { toggled: props.sidebarOpened })}>
              <NavbarToggler onClick={props.toggleSidebar}>
                <span className="navbar-toggler-bar bar1" />
                <span className="navbar-toggler-bar bar2" />
                <span className="navbar-toggler-bar bar3" />
              </NavbarToggler>
            </div>
            <NavbarBrand href="#pablo" onClick={(e) => e.preventDefault()}>
              {props.brandText}
            </NavbarBrand>
          </div>
          <NavbarToggler onClick={toggleCollapse}>
            <span className="navbar-toggler-bar navbar-kebab" />
            <span className="navbar-toggler-bar navbar-kebab" />
            <span className="navbar-toggler-bar navbar-kebab" />
          </NavbarToggler>
          <Collapse navbar isOpen={collapseOpen}>
            <Nav className="ml-auto align-items-center" navbar>
              <InputGroup className="search-bar">
                <Button color="link" onClick={toggleModalSearch}>
                  <i className="tim-icons icon-zoom-split" />
                  <span className="d-lg-none d-md-block">Search</span>
                </Button>
              </InputGroup>

              <UncontrolledDropdown nav>
                <DropdownToggle caret color="default" nav>
                  <Link to={`/mesProjetsMembre?email=${userMail}`} className="nav-link">
                    <div className="d-none d-lg-block d-xl-block">Vos projets</div>
                    <p className="d-lg-none">Vos projets</p>
                  </Link>
                </DropdownToggle>
              </UncontrolledDropdown>

              <UncontrolledDropdown nav>
                <DropdownToggle caret color="default" nav onClick={(e) => e.preventDefault()}>
                  <div className="photo">
                    <img alt="..." src={require("assets/img/img.jpg")} />
                  </div>
                  <b className="caret d-none d-lg-block d-xl-block" />
                  <p className="d-lg-none">Déconnexion</p>
                </DropdownToggle>
                <DropdownMenu className="dropdown-navbar" right tag="ul">
                  <DropdownItem divider tag="li" />
                  <NavLink tag="li">
                    <DropdownItem className="nav-item" onClick={toggleConfirmLogoutModal}>
                      Déconnexion
                    </DropdownItem>
                  </NavLink>
                </DropdownMenu>
              </UncontrolledDropdown>
              <li className="separator d-lg-none" />
            </Nav>
          </Collapse>
        </Container>
      </Navbar>

      <Modal modalClassName="modal-search" isOpen={modalSearch} toggle={toggleModalSearch}>
        <ModalHeader>
          <Input placeholder="RECHERCHE" type="text" />
          <button aria-label="Close" className="close" onClick={toggleModalSearch}>
            <i className="tim-icons icon-simple-remove" />
          </button>
        </ModalHeader>
      </Modal>

      <Modal isOpen={confirmLogoutModal} toggle={toggleConfirmLogoutModal}>
        <div className="modal-header">
          <h5 className="modal-title" id="exampleModalLabel">Confirmation</h5>
          <button type="button" className="close" data-dismiss="modal" aria-label="Close" onClick={toggleConfirmLogoutModal}>
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        <div className="modal-body">
          Êtes-vous sûr de vouloir vous déconnecter ?
        </div>
        <div className="modal-footer">
          <Button color="secondary" onClick={toggleConfirmLogoutModal}>Annuler</Button>
          <Button color="primary" onClick={handleLogout}>Déconnexion</Button>
        </div>
      </Modal>
    </>
  );
}

export default AdminNavbar;
