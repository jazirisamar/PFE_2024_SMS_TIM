
import Dashboard from "views/Dashboard.js";
import Choronologie from "views/Choronologie.js";
import UserProfile from "views/UserProfile.js";
import UpdateTicket from "views/UpdateTicket.js";
import Notification from "views/NotificationsMembre.js";
import Equipe from "views/EquipeScrum";



var routes = [

  {
    path: "/dashboard",
    name: "Tableau de bord",
    icon: "tim-icons icon-chart-pie-36",
    component: <Dashboard />,
    layout: "/membre",
  },

  {
    icon: "tim-icons icon-badge",
    path: `/Equipe`, 
    name: "Equipe",
    component: <Equipe />, 
    layout: "/membre",
  },
  {
    path: "/UpdateTicket",
    name: "Vos Tickets",
    icon: "tim-icons icon-puzzle-10",
    component: <UpdateTicket />,
    layout: "/membre",
  },


  {
    path: "/Choronologie",
    name: "Chronologie",
    icon: "tim-icons icon-time-alarm",
    component: <Choronologie />,
    layout: "/membre",
  },

  {
    path: "/user-profile",
    name: "Profile Utilisateur",
    icon: "tim-icons icon-single-02",
    component: <UserProfile />,
    layout: "/membre",
  },
  {
    path: "/notifications",
    name: "Commentaires",
    icon: "tim-icons icon-bell-55",
    component: <Notification />,
    layout: "/membre",
  },


];
export default routes;
