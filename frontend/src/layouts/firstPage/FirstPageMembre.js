import React from "react";

import FirstPage from "views/FirstPageMembre";

import FirstPageNavbar from "components/Navbars/FirstPageNavBar.js";


function First(props) {
  return (

    <div>
      <div className="content">
        <FirstPageNavbar />
        <div className="content ">
            <div className="row">
              <div className="col"style={{ marginTop: '10rem',marginLeft: '10rem' ,marginRight: '10rem'  }}>
                <FirstPage />
              </div>
            </div>
          </div>
        </div>
      </div>

  );
}

export default First;