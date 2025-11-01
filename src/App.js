import React from "react";
import Login from "./Pages/Login";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import DashBoard from "./Pages/DashBoard";
import MRfile from "./Pages/MRfile";
import Auditee from "./Pages/Auditee";
import Auditor from "./Pages/Auditor";
import { RequireAuth } from "react-auth-kit";
import DashboardAccess from "./Utilites/Dashboardaccess";
import PlanAccess from "./Utilites/Planaccess";
import ScheduleAccess from "./Utilites/ScheduleAccess";
import Reportpdf from "./Pages/Reportpdf";
import { PDFViewer } from "@react-pdf/renderer";
import Observation from "./Pages/Observation";

function App() {
  return (
    <div>
      <Routes>
        <Route element={<DashboardAccess />}>
          <Route
            path="/dashboard"
            element={
              <RequireAuth loginPath={"/"}>
                <DashBoard />
              </RequireAuth>
            }
          />
        </Route>
        <Route element={<PlanAccess />}>
          <Route
            path="/mrfile"
            element={
              <RequireAuth loginPath={"/"}>
                <MRfile />
              </RequireAuth>
            }
          />
        </Route>

        <Route
          path="/auditordash"
          element={
            <RequireAuth loginPath={"/"}>
              <Auditee />
            </RequireAuth>
          }
        />

        <Route element={<ScheduleAccess />}>
          <Route
            path="/audit1"
            element={
              <RequireAuth loginPath={"/"}>
                <Auditor auditId="1" />
              </RequireAuth>
            }
          />
        </Route>
        <Route element={<ScheduleAccess />}>
          <Route
            path="/audit2"
            element={
              <RequireAuth loginPath={"/"}>
                <Auditor auditId="2" />
              </RequireAuth>
            }
          />
        </Route>

        <Route element={<ScheduleAccess />}>
          <Route
            path="/observation"
            element={
              <RequireAuth loginPath={"/"}>
                <Observation />
              </RequireAuth>
            }
          />
        </Route>

        {/* <Route
          path="/Reportpdf"
          element={
            <PDFViewer width="1000" height="1300" positiion="relative">
              <Reportpdf />
            </PDFViewer>
          }
        /> */}

        <Route path="/" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;
