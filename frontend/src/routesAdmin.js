import DashboardAdmin from "views/Dashboard.js";
import Backlog from "views/BacklogAdmin";
import Choronologie from "views/Choronologie.js";
import UserProfile from "views/UserProfile.js";
import Equipe from "views/EquipeScrum";
import Notification from "views/Notifications";


var routes = [

  {
    path: "/dashboardAdmin",
    name: "Tableau de bord",
    icon: "tim-icons icon-chart-pie-36",
    component: <DashboardAdmin />,
    layout: "/admin",
  },
  {
    icon: "tim-icons icon-badge",
    path: "/Equipe",
    name: "Equipe",
    component: <Equipe />,
    layout: "/admin",
  },

  {
    path: "/Backlog",
    name: "Backlog",
    icon: "tim-icons icon-atom",
    component: <Backlog />,
    layout: "/admin",
  },

  {
    path: "/Choronologie",
    name: "Chronologie",
    icon: "tim-icons icon-time-alarm",
    component: <Choronologie />,
    layout: "/admin",
  },

  {
    path: "/user-profile",
    name: "Profile Utilisateur",
    icon: "tim-icons icon-single-02",
    component: <UserProfile />,
    layout: "/admin",
  },
  {
    path: "/notifications",
    name: "Notifications",
    icon: "tim-icons icon-bell-55",
    component: <Notification />,
    layout: "/admin",
  },


];
export default routes;
