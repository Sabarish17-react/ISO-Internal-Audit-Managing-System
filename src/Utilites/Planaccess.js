import { Navigate, Outlet } from "react-router-dom";

const PlanAccess = () => {
  const PlanAccess = sessionStorage.getItem("plan");
  return PlanAccess === "1" ? <Outlet /> : <Navigate to="/" />;
};
export default PlanAccess;
