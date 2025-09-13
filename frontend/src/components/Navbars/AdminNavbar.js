import React from "react";
// nodejs library that concatenates classes
import classNames from "classnames";
import { Link ,useNavigate} from "react-router-dom"; // Importer Link
// reactstrap components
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
  const [collapseOpen, setcollapseOpen] = React.useState(false);
  const [modalSearch, setmodalSearch] = React.useState(false);
  const navigate = useNavigate();
  const [color, setcolor] = React.useState("navbar-transparent");
  React.useEffect(() => {
    window.addEventListener("resize", updateColor);
    // Specify how to clean up after this effect:
    return function cleanup() {
      window.removeEventListener("resize", updateColor);
    };
  });
  // function that adds color white/transparent to the navbar on resize (this is for the collapse)
  const updateColor = () => {
    if (window.innerWidth < 993 && collapseOpen) {
      setcolor("bg-white");
    } else {
      setcolor("navbar-transparent");
    }
  };
  const toggleConfirmLogoutModal = () => {
    setConfirmLogoutModal(!confirmLogoutModal);
  };
  const [confirmLogoutModal, setConfirmLogoutModal] = React.useState(false);
  const handleLogout = () => {
    // Call the logout function
    navigate(`/Login`);
    
  };
  // this function opens and closes the collapse on small devices
  const toggleCollapse = () => {
    if (collapseOpen) {
      setcolor("navbar-transparent");
    } else {
      setcolor("bg-white");
    }
    setcollapseOpen(!collapseOpen);
  };
  // this function is to open the Search modal
  const toggleModalSearch = () => {
    setmodalSearch(!modalSearch);
  };

  return (
    <>
      <Navbar className={classNames("navbar-absolute", color)} expand="lg">
        <Container fluid>
          <div className="navbar-wrapper">
            <div
              className={classNames("navbar-toggle d-inline", {
                toggled: props.sidebarOpened,
              })}
            >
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
              <NavItem>
                <Link to="/step0" className="nav-link">
                  <Button color="primary" className="btn-round d-flex align-items-center">
                    <i className="tim-icons icon-simple-add mr-2" />
                    Créer
                  </Button>
                </Link>
              </NavItem>





              <UncontrolledDropdown nav>
                <DropdownToggle caret color="default" nav>
                  <Link to="/mesProjets" className="nav-link">

                    <div className="d-none d-lg-block d-xl-block">Vos projets</div>
                  </Link >                </DropdownToggle>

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
                  <NavLink tag="li">
                    <DropdownItem className="nav-item">Profil</DropdownItem>
                  </NavLink>
                  <NavLink tag="li">
                    <DropdownItem className="nav-item">Paramètres</DropdownItem>
                  </NavLink>
                  <DropdownItem divider tag="li" />
                  <NavLink tag="li">
                    <Link to="/login" className="nav-link">
                      <DropdownItem className="nav-item">Déconnexion</DropdownItem>
                    </Link>
                  </NavLink>
                </DropdownMenu>
              </UncontrolledDropdown>
              <li className="separator d-lg-none" />
            </Nav>
          </Collapse>
        </Container>
      </Navbar>
      <Modal
        modalClassName="modal-search"
        isOpen={modalSearch}
        toggle={toggleModalSearch}
      >
        <ModalHeader>
          <Input placeholder="RECHERCHE" type="text" />
          <button
            aria-label="Close"
            className="close"
            onClick={toggleModalSearch}
          >
            <i className="tim-icons icon-simple-remove" />
          </button>
        </ModalHeader>
      </Modal>
      <Modal isOpen={confirmLogoutModal} toggle={toggleConfirmLogoutModal}>
  <div className="modal-header">
    <h5 className="modal-title" id="exampleModalLabel">
      Confirmation
    </h5>
    <button
      type="button"
      className="close"
      data-dismiss="modal"
      aria-label="Close"
      onClick={toggleConfirmLogoutModal}
    >
      <span aria-hidden="true">&times;</span>
    </button>
  </div>
  <div className="modal-body">
    Êtes-vous sûr de vouloir vous déconnecter ?
  </div>
  <div className="modal-footer">
    <Button color="secondary" onClick={toggleConfirmLogoutModal}>
      Annuler
    </Button>
    <Button color="primary" onClick={handleLogout}>
      Déconnexion
    </Button>
  </div>
</Modal>

    </>
  );

}

export default AdminNavbar;
