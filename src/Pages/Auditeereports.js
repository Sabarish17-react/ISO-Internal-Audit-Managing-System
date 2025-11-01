// import React from "react";
// import AuditNavBar from "../Containers/AuditNavBar";
// import {
//   Table,
//   Grid,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TableBody,
//   TableCell,
//   Button,
// } from "@mui/material";
// import { useState, useEffect } from "react";
// import axios from "axios";
// import { StyledTableCell } from "../Styles/Styles";
// import { Icon } from "@iconify/react";
// import SubTable from "./SubTable";
// import { themes } from "../Themes/theme";

// const Columns = [
//   { label: "Auditor Id", align: "center", width: "10%" },
//   { label: "Date", align: "center", width: "10%" },
//   { label: "Time", align: "center", width: "15%" },
//   { label: "Branch", align: "center", width: "15%" },
//   { label: "Department", align: "center", width: "15%" },
//   { label: "Auditee", align: "center", width: "15%" },
//   { label: "Proceed", align: "center", width: "15%" },
// ];

// const Auditeereports = () => {
//   const [open, setOpen] = useState(false);
//   const [rowsData, setRowsData] = useState([]);
//   const [showTables, setShowTables] = useState([]);
//   const [modalDetails, setModalDetails] = useState([]);
//   const [rowsDataTable, setRowsDataTable] = useState([]);

//   useEffect(() => {
//     AduditeTableview();
//   }, []);

//   const AduditeTableview = () => {
//     setRowsDataTable([]);
//     setShowTables([]);
//     const AuditReq = {
//       json_type: "get await auditee list",
//       emp_no: sessionStorage.getItem("emp_no"),
//     };
//     axios
//       .post(
//         " http://13.234.151.97:8080/InHouseAPI.svc/Get__audit__masters",
//         JSON.stringify(AuditReq),
//         {
//           headers: { "Content-Type": "application/x-www-form-urlencoded" },
//         }
//       )
//       .then((response) => {
//         console.log(response.data);

//         let AuditDetails = JSON.parse(response.data).data.map((item) => ({
//           audit_id: item.audit_id,
//           date: item.date,
//           from_time: item.from_time,
//           to_time: item.to_time,
//           branch: item.branch,
//           dept: item.dept,
//           auditee: item.auditee,
//         }));

//         setRowsData(AuditDetails);
//         console.log(AuditDetails);
//       });
//   };

//   const toggleTable = (index, audit_id, branch, dept, refresh) => {
//     var takeServercall = false;

//     if (refresh === "1") {
//       const newShowTables = [...showTables];
//       newShowTables[index] = !newShowTables[index];
//       setShowTables(newShowTables);
//       if (!rowsDataTable[index]) {
//         takeServercall = true;
//       }
//     } else {
//       takeServercall = true;
//     }

//     if (takeServercall === true) {
//       const Proceed = {
//         json_type: "get obs data",
//         audit_id: audit_id,
//         branch: branch,
//         dept: dept,
//       };
//       axios
//         .post(
//           " http://13.234.151.97:8080/InHouseAPI.svc/Get__audit__masters",
//           JSON.stringify(Proceed),
//           {
//             headers: { "Content-Type": "application/x-www-form-urlencoded" },
//           }
//         )
//         .then((response) => {
//           console.log(response.data);
//           const newChildTableData = [...rowsDataTable];
//           let TableShowDetails = JSON.parse(response.data).data.map((item) => ({
//             clasref: item.clas_ref,
//             obs: item.obs,
//             obs_id: item.obs_id,
//             status: item.status,
//             flag: item.flag,
//           }));

//           newChildTableData[index] = TableShowDetails;
//           setRowsDataTable(newChildTableData);
//           console.log(TableShowDetails);
//         });
//     }
//   };

//   return (
//     <React.Fragment>
//       <AuditNavBar />

//       <Grid style={{ marginLeft: "1.3rem", marginRight: "1.3rem" }}>
//         <TableContainer>
//           <Table sx={{ width: "100%" }} aria-label="customized table">
//             <TableHead>
//               <TableRow>
//                 {Columns &&
//                   Columns.map((item) => (
//                     <StyledTableCell
//                       key={item.label}
//                       align={item.align}
//                       style={{ width: item.width }}
//                     >
//                       {item.label}
//                     </StyledTableCell>
//                   ))}
//               </TableRow>
//             </TableHead>
//             {rowsData &&
//               rowsData.map((row, parentId) => {
//                 return (
//                   <TableBody key={parentId}>
//                     <TableRow>
//                       <TableCell
//                         style={{
//                           textAlign: "center",
//                           width: "10%",
//                           fontSize: "1.3rem",
//                           fontFamily: "Times New Roman",
//                         }}
//                       >
//                         {row.audit_id}
//                       </TableCell>
//                       <TableCell
//                         style={{
//                           textAlign: "center",
//                           width: "10%",
//                           fontSize: "1.3rem",
//                           fontFamily: "Times New Roman",
//                         }}
//                       >
//                         {row.date}
//                       </TableCell>
//                       <TableCell
//                         style={{
//                           textAlign: "center",
//                           width: "15%",
//                           fontSize: "1.3rem",
//                           fontFamily: "Times New Roman",
//                         }}
//                       >
//                         {row.from_time} - {row.to_time}
//                       </TableCell>
//                       <TableCell
//                         style={{
//                           textAlign: "center",
//                           width: "15%",
//                           fontSize: "1.3rem",
//                           fontFamily: "Times New Roman",
//                         }}
//                       >
//                         {row.branch}
//                       </TableCell>
//                       <TableCell
//                         style={{
//                           textAlign: "center",
//                           width: "15%",
//                           fontSize: "1.4rem",
//                           fontFamily: "Times New Roman",
//                         }}
//                       >
//                         {row.dept}
//                       </TableCell>
//                       <TableCell
//                         style={{
//                           textAlign: "left",
//                           width: "15%",
//                           fontSize: "1.3rem",
//                           fontFamily: "Times New Roman",
//                           paddingLeft: "3rem",
//                         }}
//                       >
//                         {row.auditee}
//                       </TableCell>
//                       <TableCell
//                         style={{
//                           textAlign: "center",
//                           width: "15%",
//                           fontSize: "1.2rem",
//                           fontFamily: "Times New Roman",
//                         }}
//                       >
//                         <Button
//                           sx={{
//                             backgroundColor: "#003366",
//                             color: "#FFFFFF",
//                             "&:hover": {
//                               backgroundColor: `${themes.bgColor.hover}`,
//                             },
//                           }}
//                           onClick={(e) => {
//                             toggleTable(
//                               parentId,
//                               row.audit_id,
//                               row.branch,
//                               row.dept,
//                               "1"
//                             );
//                           }}
//                         >
//                           Proceed
//                         </Button>
//                       </TableCell>
//                     </TableRow>
//                     {showTables[parentId] && (
//                       <TableRow>
//                         <TableCell
//                           colSpan={7}
//                           sx={{
//                             paddingLeft: "10rem",
//                             paddingRight: "10rem",
//                           }}
//                         >
//                           <SubTable
//                             rowsData={rowsDataTable[parentId]}
//                             audit_id={row.audit_id}
//                             branch={row.branch}
//                             dept={row.dept}
//                             index={parentId}
//                             auditeetablerefresh={AduditeTableview}
//                             AduditeTableviewprops={(e) => {
//                               toggleTable(
//                                 parentId,
//                                 row.audit_id,
//                                 row.branch,
//                                 row.dept,
//                                 "2"
//                               );
//                             }}
//                           />
//                         </TableCell>
//                       </TableRow>
//                     )}
//                   </TableBody>
//                 );
//               })}
//           </Table>
//         </TableContainer>
//       </Grid>
//     </React.Fragment>
//   );
// };

// export default Auditeereports;
