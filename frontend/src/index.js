import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter ,Route, Routes, Navigate } from "react-router-dom";

import LoginLayout from "layouts/firstPage/Login";
import ScrumMasterLayout from "layouts/Admin/ScrumMaster";
import AdministrateurLayout from "layouts/Admin/Administrateur";
import MembreLayout from "layouts/Membre/Membre";
import InscriptionLayout from "layouts/Inscription/Inscription.js";
import InscriptionAdminLayout from "layouts/Inscription/InscriptionAdmin";
import Step0Layout from "layouts/Projet/Step0";
import Step1Layout from "layouts/Projet/Step1";
import Step2Layout from "layouts/Projet/Step2";
import Step3Layout from "layouts/Projet/Step3";
import Step4Layout from "layouts/Projet/Step4";
import MembreKanbanLayout from "layouts/Admin/MembreKanban";


import FirstPageLayout from "layouts/firstPage/firstPage.js";
import FirstPageMembreLayout from "layouts/firstPage/FirstPageMembre.js";
import PrivateRoute from 'PrivateRoute';





import "assets/scss/black-dashboard-react.scss";
import "assets/demo/demo.css";
import "assets/css/nucleo-icons.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

import ThemeContextWrapper from "./components/ThemeWrapper/ThemeWrapper";
import BackgroundColorWrapper from "./components/BackgroundColorWrapper/BackgroundColorWrapper";
import ButtonColorWrapper from "./components/BackgroundColorWrapper/BottonColorWrapper";

import { UserEmailProvider } from "./contexts/UserEmailContext";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>

  <ThemeContextWrapper>
    <BackgroundColorWrapper>
      <ButtonColorWrapper>
      <UserEmailProvider>

      <BrowserRouter>
        <Routes>

        <Route path="/mesProjets" element={<FirstPageLayout/>} />
        <Route path="/mesProjetsMembre" element={  <PrivateRoute>
            <FirstPageMembreLayout />
          </PrivateRoute>
        } />
        <Route path="/Inscription" element={<InscriptionLayout/>} />
        <Route path="/InscriptionAdmin" element={<InscriptionAdminLayout/>} />
          <Route path="/ScrumMaster/*" element={<ScrumMasterLayout />} />
          <Route path="/MembreKanban/*" element={<MembreKanbanLayout />} />
          <Route path="/Login/*" element={<LoginLayout />} />
          <Route path="/admin/*" element={<AdministrateurLayout />} />
          <Route path="/membre/*" element={<MembreLayout />} />
          <Route path="/Step0/*" element={<Step0Layout />} />
          <Route path="/Step1/*" element={<Step1Layout />} />
          <Route path="/Step2/*" element={<Step2Layout />} />
          <Route path="/Step3/*" element={<Step3Layout />} />
          <Route path="/Step4/*" element={<Step4Layout />} />
          






          <Route path="*" element={<Navigate to="/Login" replace />} />

    
          
            
          </Routes>
          
      </BrowserRouter>
      </UserEmailProvider>

      </ButtonColorWrapper>

    </BackgroundColorWrapper>
  </ThemeContextWrapper>
  </React.StrictMode>,
  document.getElementById('root')

);

