import { Navigate, Outlet } from "react-router-dom";

const DashboardAccess = () => {
  const dashboard = sessionStorage.getItem("dash");
  return dashboard === "1" ? <Outlet /> : <Navigate to="/" />;
};
export default DashboardAccess;
