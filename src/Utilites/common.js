export const setEmployeeNameSession = (emp_name) => {
  sessionStorage.setItem("emp_name", emp_name);
};
export const setEmployeeNumSession = (emp_no) => {
  sessionStorage.setItem("emp_no", emp_no);
};
export const setAuditIdSession = (emp_no) => {
  sessionStorage.setItem("auditlevel", emp_no);
};
export const setDashboardsession = (dash) => {
  sessionStorage.setItem("dash", dash);
};
export const setplansession = (plan) => {
  sessionStorage.setItem("plan", plan);
};
export const setschedulesession = (sch) => {
  sessionStorage.setItem("sch", sch);
};

export const setdashAccesssession = (dash) => {
  sessionStorage.setItem("dash", dash);
};
export const setplanAccesssession = (plan) => {
  sessionStorage.setItem("plan", plan);
};
export const setscheduleAccesssession = (sch) => {
  sessionStorage.setItem("sch", sch);
};

export const setAdminWebAccessession = (admin) => {
  sessionStorage.setItem("admin", admin);
};

export const getEmployeeNameSession = () => {
  const emp_name = sessionStorage.getItem("emp_name");
  if (emp_name) return emp_name;
  else return null;
};
export const getEmployeeNumSession = () => {
  const emp_no = sessionStorage.getItem("emp_no");
  if (emp_no) return emp_no;
  else return null;
};
export const getdashAccess = () => {
  const dash = sessionStorage.getItem("dash");
  if (dash) return dash;
  else return null;
};
export const getPlanAccess = () => {
  const plan = sessionStorage.getItem("plan");
  if (plan) return plan;
  else return null;
};
export const getSchAccess = () => {
  const sch = sessionStorage.getItem("sch");
  if (sch) return sch;
  else return null;
};

export const getAdminAccess = () => {
  const admin = sessionStorage.getItem("admin");
  if (admin) return admin;
  else return null;
};

export const removeUserSession = () => {
  sessionStorage.removeItem("emp_name");
  sessionStorage.removeItem("emp_no");
  sessionStorage.removeItem("admin");
  sessionStorage.clear();
};
