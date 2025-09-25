
import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Login from "../pages/login/page";
import AdminDashboard from "../pages/admin/page";
import AdminDepartments from "../pages/admin/departments/page";
import AdminUsers from "../pages/admin/users/page";
import AdminAllIssues from "../pages/admin/issues/page";
import DepartmentDashboard from "../pages/department/page";
import UserDashboard from "../pages/user/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/admin",
    element: <AdminDashboard />,
  },
  {
    path: "/admin/departments",
    element: <AdminDepartments />,
  },
  {
    path: "/admin/users",
    element: <AdminUsers />,
  },
  {
    path: "/admin/issues",
    element: <AdminAllIssues />,
  },
  {
    path: "/department",
    element: <DepartmentDashboard />,
  },
  {
    path: "/user",
    element: <UserDashboard />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
