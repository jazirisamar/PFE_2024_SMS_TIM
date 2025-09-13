import React from "react";

import FirstPage from "views/FirstPage.js";

//import AdminNavbar from "components/Navbars/AdminNavbar.js";
import MembreNavbar from "components/Navbars/AdminNavbar";

import FixedPlugin2 from "components/FixedPlugin/FixedPlugin2.js";
import { ButtonColorContext } from "contexts/ButtonColorContext";



function First(props) {
  return (
    <ButtonColorContext.Consumer>
    {({ color, changeColor }) => (
 
    <React.Fragment>

    <div>
      <div className="content">
        <MembreNavbar />
        <div className="content ">
            <div className="row">
              <div className="col"style={{ marginTop: '10rem',marginLeft: '10rem' ,marginRight: '10rem'  }}>
                <FirstPage />
              </div>
            </div>
          </div>
        </div>
      </div>
       <FixedPlugin2 color={color} handleBgClick={changeColor} />
       </React.Fragment>
    )}
        </ButtonColorContext.Consumer>

  );
}

export default First;