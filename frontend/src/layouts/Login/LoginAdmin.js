
import React from "react";
//import Admin from "./Admin/Admin.js";

//import { Route, Routes/*, Navigate*/ } from "react-router-dom";
import LoginView from "views/LoginAdmin";
/*
import routes from "routes.js";

import logo from "assets/img/react-logo.png";
*/
function LoginAdmin(props) {
  return (
    <div className="wrapper">
      <div className="main-panel">
        <div className="content">
        <LoginView/>
       
         
        </div>
      </div>
    </div>
  );
}

export default LoginAdmin;
