
import Dashboard from "views/DashboardKanban.js";
import Backlog from "views/BacklogKanban";
import Choronologie from "views/Choronologie.js";
import Notifications from "views/Notifications.js";
import TableList from "views/TableList.js";
import Tickets from "views/UpdateTicket";
import UserProfile from "views/UserProfile.js";
//import Equipe from "views/EquipeScrum";





var routes = [
  {
    path: "/dashboard",
    name: "Tableau de bord",
    icon: "tim-icons icon-chart-pie-36",
    component: <Dashboard />,
    layout: "/Kanban",
  },
  
  {
    path: "/Backlog",
    name: "Backlog",
    icon: "tim-icons icon-atom",
    component: <Backlog />,
    layout: "/Kanban",
  },
  {
    path: "/Choronologie",
    name: "Chronologie",
    icon: "tim-icons icon-time-alarm",
    component: <Choronologie />,
    layout: "/Kanban",
  },
  {
    path: "/tables",
    name: "Tableau",
    icon: "tim-icons icon-puzzle-10",
    component: <TableList />,
    layout: "/Kanban",
  },

  {
    path: "/Tickets",
    name: "Ticket",
    icon: "tim-icons icon-align-center",
    component: <Tickets />,
    layout: "/Kanban",
  },
  {
    path: "/user-profile",
    name: "Profil Utilisateur",
    icon: "tim-icons icon-single-02",
    component: <UserProfile />,
    layout: "/Kanban",
  },
  {
    path: "/notifications",
    name: "Notifications",
    icon: "tim-icons icon-bell-55",
    component: <Notifications />,
    layout: "/Kanban",
  },




];
export default routes;
