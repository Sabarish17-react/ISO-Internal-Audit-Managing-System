import { Navigate, Outlet } from "react-router-dom";

const ScheduleAccess = () => {
  const schedule = sessionStorage.getItem("sch");
  return schedule === "1" ? <Outlet /> : <Navigate to="/" />;
};

export default ScheduleAccess;
