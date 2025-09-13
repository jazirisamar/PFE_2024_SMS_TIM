

import React from "react";
import { Route, Routes, Navigate, useLocation } from "react-router-dom";
// javascript plugin used to create scrollbars on windows
import PerfectScrollbar from "perfect-scrollbar";

// core components
import MembreNavbar from "components/Navbars/FirstPageNavBar.js";
import Footer from "components/Footer/Footer.js";
import Sidebar from "components/Sidebar/Sidebar2.js";
import FixedPlugin from "components/FixedPlugin/FixedPlugin.js";
import { projectId } from "../../views/FirstPageMembre"; 
import { UserEmailProvider, useUserEmail } from '../../contexts/UserEmailContext'; // Importez useUserEmail

import UpdateTicket from '../../views/UpdateTicket';


import routes from "routesMembre";

import logo from "assets/img/img3.jpg";
import { BackgroundColorContext } from "contexts/BackgroundColorContext";


var ps;

function Membre(props) {
  const location = useLocation();
  const mainPanelRef = React.useRef(null);
  const userEmail = useUserEmail(); // Récupérez userEmail depuis le contexte

  const [sidebarOpened, setsidebarOpened] = React.useState(
    document.documentElement.className.indexOf("nav-open") !== -1
  );
  React.useEffect(() => {
    if (navigator.platform.indexOf("Win") > -1) {
      document.documentElement.className += " perfect-scrollbar-on";
      document.documentElement.classList.remove("perfect-scrollbar-off");
      ps = new PerfectScrollbar(mainPanelRef.current, {
        suppressScrollX: true,
      });
      let tables = document.querySelectorAll(".table-responsive");
      for (let i = 0; i < tables.length; i++) {
        ps = new PerfectScrollbar(tables[i]);
      }
    }
    // Specify how to clean up after this effect:
    return function cleanup() {
      if (navigator.platform.indexOf("Win") > -1) {
        ps.destroy();
        document.documentElement.classList.add("perfect-scrollbar-off");
        document.documentElement.classList.remove("perfect-scrollbar-on");
      }
    };
  });
  React.useEffect(() => {
    if (navigator.platform.indexOf("Win") > -1) {
      let tables = document.querySelectorAll(".table-responsive");
      for (let i = 0; i < tables.length; i++) {
        ps = new PerfectScrollbar(tables[i]);
      }
    }
    document.documentElement.scrollTop = 0;
    document.scrollingElement.scrollTop = 0;
    if (mainPanelRef.current) {
      mainPanelRef.current.scrollTop = 0;
    }
  }, [location]);
  // this function opens and closes the sidebar on small devices
  const toggleSidebar = () => {
    document.documentElement.classList.toggle("nav-open");
    setsidebarOpened(!sidebarOpened);
  };
  const getRoutes = (routes) => {
    return routes.map((prop, key) => {
      if (prop.layout === "/membre") {
        return (
          <Route   path={`${prop.path}/:projectId`} 
          element={React.cloneElement(prop.component, { projectId })}
            key={key} 
            exact  />
        );
      } else {
        return null;
      }
    });
  };
  const getBrandText = (path) => {
    for (let i = 0; i < routes.length; i++) {
      if (location.pathname.indexOf(routes[i].layout + routes[i].path) !== -1) {
        return routes[i].name;
      }
    }
    return "Brand";
  };
  return (
    <BackgroundColorContext.Consumer>
      {({ color, changeColor }) => (
        <React.Fragment>

          <div className="wrapper">
            <Sidebar
              routes={routes}
              logo={{
                outterLink: "https://www.creative-tim.com/",
                text: "SMS Tim",
                imgSrc: logo,
              }}
              toggleSidebar={toggleSidebar}
            />
            <div className="main-panel" ref={mainPanelRef} data={color}>
              <MembreNavbar
                brandText={getBrandText(location.pathname)}
                toggleSidebar={toggleSidebar}
                sidebarOpened={sidebarOpened}
              />
                            <UserEmailProvider>

              <Routes>
                {getRoutes(routes)}
                <Route
                  path="/"
                  element={<Navigate to={`/membre/dashboard/${projectId}`} replace />}
                />
                  <Route
    path="/membre/dashboard/:projectId"
    element={<UpdateTicket userEmail={userEmail} />} // Ajoutez cette ligne
  />
              </Routes>
              </UserEmailProvider>

              {
                // we don't want the Footer to be rendered on map page
                location.pathname === "/membre/maps" ? null : <Footer fluid />
              }
            </div>
          </div>

          <FixedPlugin bgColor={color} handleBgClick={changeColor} />
        </React.Fragment>
      )}
    </BackgroundColorContext.Consumer>
  );
}

export default Membre;
