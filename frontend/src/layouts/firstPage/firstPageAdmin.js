import React from "react";


import FirstPageAdmin from "views/FirestPageAdmin";
import AdminNavbar from "components/Navbars/AdminNavbar.js";

function FirstAdmin(props) {
 // Retrieve memberId from URL parameters

  return (
    <div>
      <div className="content">
        <AdminNavbar />
        <div className="content ">
          <div className="row">
            <div className="col" style={{ marginTop: '10rem', marginLeft: '10rem', marginRight: '10rem' }}>
              <FirstPageAdmin  />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FirstAdmin;
