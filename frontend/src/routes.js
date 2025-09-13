import Dashboard from "views/Dashboard.js";
import Backlog from "views/Backlog.js";
import Choronologie from "views/Choronologie.js";
import Notifications from "views/Notifications.js";
import TableList from "views/TableList.js";
import Tickets from "views/Tickets.js";
import UserProfile from "views/UserProfile.js";
import Equipe from "views/EquipeScrum";

var routes = [
  {
    path: `/dashboard`, 
    name: "Tableau de bord",
    icon: "tim-icons icon-chart-pie-36",
    component: <Dashboard />,
    layout: "/ScrumMaster",
  },
  {
    icon: "tim-icons icon-badge",
    path: `/Equipe`, 
    name: "Equipe",
    component: <Equipe />, 
    layout: "/ScrumMaster",
  },
  {
    path: `/Backlog`, 
    name: "Backlog",
    icon: "tim-icons icon-atom",
    component: <Backlog />,
    layout: "/ScrumMaster",
  },
  {
    path: `/Choronologie`, 
    name: "Chronologie",
    icon: "tim-icons icon-time-alarm",
    component: <Choronologie />,
    layout: "/ScrumMaster",
  },
  {
    path: `/tables`, 
    name: "Tableau",
    icon: "tim-icons icon-puzzle-10",
    component: <TableList />,
    layout: "/ScrumMaster",
  },
  {
    path: `/Tickets`, 
    name: "Ticket",
    icon: "tim-icons icon-align-center",
    component: <Tickets />,
    layout: "/ScrumMaster",
  },
  {
    path: `/user-profile`, 
    name: "Profil Utilisateur",
    icon: "tim-icons icon-single-02",
    component: <UserProfile />,
    layout: "/ScrumMaster",
  },
  {
    path: `/notifications`, 
    icon: "tim-icons icon-bell-55",
    name: "Commentaires",
    component: <Notifications />,
    layout: "/ScrumMaster",
  },
];

export default routes;
