// import React, { useEffect, useRef, useState } from "react";
// import AuditNavBar from "../Containers/AuditNavBar";
// import {
//   Box,
//   Button,
//   FormControl,
//   Grid,
//   IconButton,
//   InputAdornment,
//   MenuItem,
//   Modal,
//   Paper,
//   Select,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TablePagination,
//   TableRow,
//   TextField,
//   Typography,
// } from "@mui/material";
// import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
// import {
//   DatePicker,
//   LocalizationProvider,
//   pickersLayoutClasses,
// } from "@mui/x-date-pickers";
// import dayjs from "dayjs";
// import axios from "axios";
// import SearchIcon from "@mui/icons-material/Search";
// import CloseIcon from "@mui/icons-material/Close";
// import CheckCircleIcon from "@mui/icons-material/CheckCircle";
// import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
// import RadioButtonChecked from "@mui/icons-material/RadioButtonChecked";
// import DeleteIcon from "@mui/icons-material/Delete";
// import { themes } from "../Themes/theme";
// const initialRow = {
//   id: 1,
//   clas_ref: "",
//   obs: "",
//   status: "", // Set default status as needed
// };

// const Observation = () => {
//   const [year, setYear] = useState(dayjs());
//   const [auditId, setAuditId] = useState("");
//   const [auditIdList, setAuditIdList] = useState([]);
//   const [auditIdnum, setAuditIdNum] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [rowsData, setRowsData] = useState([]);
//   const [auditormodaldetails, setAuditorModalDetails] = useState([]);
//   const [open, setOpen] = useState(false);
//   const [showtablecell, setTablecell] = useState([initialRow]);

//   const handleAddRow = () => {
//     const newRow = {
//       id: showtablecell.length + 1,
//       clas_ref: "",
//       obs: "",
//       status: "",
//     };
//     setTablecell([...showtablecell, newRow]); // Add the new row to the rows state
//   };
//   const data = auditormodaldetails && auditormodaldetails.data;
//   const addData = []; // Declare addData as an array to store data

//   if (data && data.length > 0) {
//     // Check if data is not null/undefined and is not an empty array
//     for (let x = 0; x < data.length; x++) {
//       addData.push({
//         id: x,
//         clas_ref: data[x].clas_ref,
//         obs: data[x].obs,
//         status: data[x].status,
//       });
//     }
//   }

//   const getAuditIdCalled = useRef(false);

//   const Columns = [
//     { label: "Date", align: "center", width: "7%" },
//     { label: "Branch", align: "center", width: "10%" },
//     { label: "Department", align: "left", width: "14%" },
//     { label: "Time", align: "center", width: "10%" },
//     { label: "Auditor", align: "center", width: "19%" },
//     { label: "Auditee", align: "center", width: "19%" },
//     { label: "MR", align: "center", width: "21%" },
//   ];
//   const style = {
//     position: "absolute",
//     top: "50%",
//     left: "50%",
//     transform: "translate(-50%, -50%)",
//     width: "98%",
//     height: "95%",
//     bgcolor: "background.paper",
//     border: "2px solid #FFFFFF",
//     boxShadow: 24,
//     p: 3,
//   };
//   const styleIcon = {
//     top: 3,
//     right: 3,
//     position: "fixed",
//     color: "red",
//   };
//   const handleChangeYear = (e) => {
//     setYear(e);
//     setPage(0);
//   };

//   const handleChangeAuditId = (value) => {
//     setAuditId(value);
//   };
//   const handleChangePage = (e, newPage) => {
//     setPage(newPage);
//   };

//   const handleChangeRowsPerPage = (e) => {
//     setRowsPerPage(e.target.value);
//     setPage(0);
//   };

//   const getAuditId = (yr) => {
//     let getMonth = {
//       json_type: "get plan",
//       year: dayjs(yr).format("YYYY"),
//     };
//     console.log(getMonth);

//     axios
//       .post(
//         "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
//         JSON.stringify(getMonth),
//         {
//           headers: { "Content-Type": "application/x-www-form-urlencoded" },
//         }
//       )
//       .then((response) => {
//         // console.log(response.data);

//         if (JSON.parse(response.data).json_sts == "1") {
//           if (JSON.parse(response.data).data.length != 0) {
//             let monthItem = JSON.parse(response.data).data.map((item) => ({
//               month: item.plan_1,
//               monthid: item.plant_1_id,
//             }));
//             setAuditId(JSON.parse(response.data).data[0].plant_1_id);

//             setAuditIdNum(JSON.parse(response.data).data[0].plant_1_id);
//             setAuditIdList(monthItem);
//           } else {
//             alert("Plan Not Available.!");
//             setAuditIdList([]);
//           }
//         } else {
//           alert(JSON.parse(response.data).error_msg);
//         }
//       });
//   };
//   const baseURL =
//     "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters";

//   const handleOverallDetails = (year, audit_id) => {
//     console.log(audit_id);

//     const AuditReq = {
//       json_type: "get await auditor list",
//       emp_no: sessionStorage.getItem("emp_no"),
//       year: dayjs(year).format("YYYY"),
//       audit_id: audit_id,
//     };
//     console.log(AuditReq);
//     axios
//       .post(baseURL, JSON.stringify(AuditReq), {
//         headers: { "Content-Type": "application/x-www-form-urlencoded" },
//       })
//       .then((response) => {
//         console.log(response.data);

//         let AuditDetails = JSON.parse(response.data).data.map((item) => ({
//           audit_id: item.audit_id,
//           date: item.date,
//           from_time: item.from_time,
//           to_time: item.to_time,
//           branch: item.branch,
//           dept: item.dept,
//           duration: item.duration,
//           auditee: item.auditee,
//           auditor: item.auditor,
//           obs_start: item.obs_start,
//           auditee_start: item.auditee_start,
//           mr_start: item.mr_start,
//           mr: item.mr,
//           auditor_num: item.auditor_num,
//           auditee_num: item.auditee_num,
//           mr_num: item.mr_num,
//         }));

//         setRowsData(AuditDetails);
//         console.log(AuditDetails);
//       });
//   };

//   const handleAuditorDetails = (id, branch, dept) => {
//     setAuditorModalDetails([]);
//     const Proceed = {
//       json_type: "get obs data",
//       audit_id: id,
//       branch: branch,
//       dept: dept,
//     };
//     axios
//       .post(baseURL, JSON.stringify(Proceed), {
//         headers: { "Content-Type": "application/x-www-form-urlencoded" },
//       })
//       .then((response) => {
//         console.log(response.data);
//         setAuditorModalDetails(JSON.parse(response.data));

//         setOpen(true);
//         console.log(JSON.parse(response.data));
//       });
//   };

//   const closeModaldtetail = () => {
//     setOpen(false);
//     setTablecell([initialRow]);
//   };

//   const handleDeleteRow = (id) => {
//     const updatedData = showtablecell.filter((row) => row.id !== id);
//     setTablecell(updatedData);
//   };

//   const filteredData = rowsData.filter((item) => {
//     const itemValues = Object.values(item).map((value) =>
//       String(value).toLowerCase()
//     );
//     return itemValues.some((value) => value.includes(searchTerm.toLowerCase()));
//   });

//   const saveAuditorObs = (a_id, branch, dept) => {
//     console.log(showtablecell);
//     var ObsData = [];
//     if (showtablecell.length == 0) {
//       alert("Enter Observation Details(Click Add Button)");
//       return;
//     }
//     for (var x = 0; x < showtablecell.length; x++) {
//       if (document.getElementById("ClauseRef_" + x).value == "") {
//         alert("Enter Clause Ref.");
//         document.getElementById("ClauseRef_" + x).focus();
//         return;
//       } else if (document.getElementById("Observation_" + x).value == "") {
//         alert("Enter Observation");
//         document.getElementById("Observation_" + x).focus();
//         return;
//       } else if (
//         document.getElementById("CheckPointOP_" + x).checked == false &&
//         document.getElementById("CheckPointON_" + x).checked == false &&
//         document.getElementById("CheckPointOI_" + x).checked == false &&
//         document.getElementById("CheckPointNC_" + x).checked == false
//       ) {
//         alert("Select Status");
//         return;
//       } else {
//         var statusFlag = "1";
//         if (document.getElementById("CheckPointOP_" + x).checked == true) {
//           statusFlag = "1";
//         } else if (
//           document.getElementById("CheckPointON_" + x).checked == true
//         ) {
//           statusFlag = "2";
//         } else if (
//           document.getElementById("CheckPointOI_" + x).checked == true
//         ) {
//           statusFlag = "3";
//         } else if (
//           document.getElementById("CheckPointNC_" + x).checked == true
//         ) {
//           statusFlag = "4";
//         }
//         ObsData.push({
//           cls_ref: document.getElementById("ClauseRef_" + x).value,
//           obs: document.getElementById("Observation_" + x).value,
//           obs_status: statusFlag,
//         });
//       }
//     }

//     let objData = {
//       json_type: "auditor obs save",
//       audit_id: a_id,
//       data: ObsData,
//       branch: branch,
//       dept: dept,
//     };
//     console.log(objData);
//     axios
//       .post(
//         "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/schdule__audit",
//         JSON.stringify(objData),
//         {
//           headers: { "Content-Type": "application/x-www-form-urlencoded" },
//         }
//       )
//       .then((response) => {
//         console.log(response.data);
//         if (JSON.parse(response.data).json_sts === "1") {
//           alert("Saved Successfully.");
//         } else if (JSON.parse(response.data).json_sts === "2") {
//           alert(JSON.parse(response.data).error_msg);
//         } else {
//           alert(JSON.parse(response.data).error_msg);
//         }
//       });
//   };
//   const submitAuditorObs = (a_id, branch, dept) => {
//     var ObsData = [];
//     if (showtablecell.length == 0) {
//       alert("Enter Observation Details(Click Add Button)");
//       return;
//     }
//     for (var x = 0; x < showtablecell.length; x++) {
//       if (document.getElementById("ClauseRef_" + x).value == "") {
//         alert("Enter Clause Ref.");
//         document.getElementById("ClauseRef_" + x).focus();
//         return;
//       } else if (document.getElementById("Observation_" + x).value == "") {
//         alert("Enter Observation");
//         document.getElementById("Observation_" + x).focus();
//         return;
//       } else if (
//         document.getElementById("CheckPointOP_" + x).checked == false &&
//         document.getElementById("CheckPointON_" + x).checked == false &&
//         document.getElementById("CheckPointOI_" + x).checked == false &&
//         document.getElementById("CheckPointNC_" + x).checked == false
//       ) {
//         alert("Select Status");
//         return;
//       } else {
//         var statusFlag = "1";
//         if (document.getElementById("CheckPointOP_" + x).checked == true) {
//           statusFlag = "1";
//         } else if (
//           document.getElementById("CheckPointON_" + x).checked == true
//         ) {
//           statusFlag = "2";
//         } else if (
//           document.getElementById("CheckPointOI_" + x).checked == true
//         ) {
//           statusFlag = "3";
//         } else if (
//           document.getElementById("CheckPointNC_" + x).checked == true
//         ) {
//           statusFlag = "4";
//         }
//         ObsData.push({
//           cls_ref: document.getElementById("ClauseRef_" + x).value,
//           obs: document.getElementById("Observation_" + x).value,
//           obs_status: statusFlag,
//         });
//       }
//     }

//     let objData = {
//       json_type: "auditor obs submit",
//       audit_id: a_id,
//       data: ObsData,
//       branch: branch,
//       dept: dept,
//     };
//     console.log(objData);
//     axios
//       .post(
//         "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/schdule__audit",
//         JSON.stringify(objData),
//         {
//           headers: { "Content-Type": "application/x-www-form-urlencoded" },
//         }
//       )
//       .then((response) => {
//         console.log(response.data);
//         if (JSON.parse(response.data).json_sts === "1") {
//           alert("Submitted Successfully.");
//           closeModaldtetail();
//           handleOverallDetails(year, a_id);
//         } else if (JSON.parse(response.data).json_sts === "2") {
//           alert(JSON.parse(response.data).error_msg);
//         } else {
//           alert(JSON.parse(response.data).error_msg);
//         }
//       });

//     let userObj = JSON.stringify(objData);
//     console.log(userObj);
//   };

//   useEffect(() => {
//     if (!getAuditIdCalled.current) {
//       getAuditId(year);
//       getAuditIdCalled.current = true;
//     }
//   }, [year]);
//   useEffect(() => {
//     if (auditId) {
//       handleOverallDetails(year, auditId);
//     }
//   }, [year, auditId]);

//   return (
//     <React.Fragment>
//       <AuditNavBar />

//       {/* Auditor Modal View Details */}

//       <Modal open={open} style={{ marginTop: "1rem", overflow: "auto" }}>
//         <Box sx={style} style={{ overflow: "auto" }}>
//           <IconButton size="large" onClick={closeModaldtetail}>
//             <CloseIcon fontSize="large" sx={styleIcon} />
//           </IconButton>

//           <Grid
//             item
//             xs={12}
//             md={12}
//             lg={12}
//             style={{
//               marginTop: "0rem",
//               marginRight: "1.3rem",
//               marginLeft: "1.3rem",
//               height: "fit-content",
//             }}
//           >
//             <Paper elevation={4} sx={{ backgroundColor: "rgb(38, 80, 115)" }}>
//               <Typography
//                 sx={{
//                   fontSize: "1.8rem",
//                   fontFamily: "Times New Roman ",
//                   textAlign: "center",
//                   color: "#FFFFFF",
//                   letterSpacing: 3,
//                 }}
//               >
//                 Auditor Observation
//               </Typography>
//             </Paper>
//           </Grid>
//           <Grid
//             item
//             xs={12}
//             md={12}
//             lg={12}
//             style={{
//               marginTop: "1rem",
//               marginLeft: "1.3rem",
//               marginRight: "1.3rem",
//               height: "auto",
//             }}
//           >
//             <Table>
//               <TableRow
//                 style={{
//                   borderBottom: "2px solid #000000",
//                   borderTop: "2px solid #000000",
//                   margin: "0rem!important",
//                   padding: "0rem!important",
//                 }}
//               >
//                 <TableCell
//                   align="center"
//                   style={{
//                     width: "15%",
//                     backgroundColor: "#003366",
//                     fontSize: "1.5rem",
//                     fontFamily: "Times New Roman",
//                     color: "#FFFFFF",

//                     borderBottom: "2px solid #FFFFFF",
//                   }}
//                 >
//                   Audit No
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{
//                     width: "35%",
//                     backgroundColor: "#FAF9F6",
//                     fontSize: "1.5rem",
//                     fontFamily: "Times New Roman",
//                     color: "#000000",
//                     textAlign: "center",
//                     borderBottom: "2px solid #000000",
//                     paddingRight: "3%",
//                   }}
//                 >
//                   {auditormodaldetails.audit_id}
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{
//                     width: "15%",
//                     backgroundColor: "#003366",
//                     fontSize: "1.5rem",
//                     fontFamily: "Times New Roman",
//                     color: "#FFFFFF",
//                     borderBottom: "2px solid #FFFFFF",
//                   }}
//                 >
//                   Auditor
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{
//                     width: "35%",
//                     backgroundColor: "#FAF9F6",
//                     fontSize: "1.35rem",
//                     fontFamily: "Times New Roman",
//                     color: "#000000",
//                     textAlign: "center",
//                     borderBottom: "2px solid #000000",
//                   }}
//                 >
//                   {auditormodaldetails.auditor_name}
//                 </TableCell>
//               </TableRow>
//               <TableRow
//                 style={{
//                   borderBottom: "2px solid #000000",
//                   borderTop: "2px solid #000000",
//                 }}
//               >
//                 <TableCell
//                   style={{
//                     width: "15%",
//                     backgroundColor: "#003366",
//                     fontSize: "1.5rem",
//                     fontFamily: "Times New Roman",
//                     color: "#FFFFFF",
//                     textAlign: "center",
//                     borderBottom: "2px solid #FFFFFF",
//                   }}
//                 >
//                   Branch & Depart.
//                 </TableCell>
//                 <TableCell
//                   sx={{
//                     width: "35%",
//                     backgroundColor: "#FAF9F6",
//                     fontSize: "1.4rem",
//                     fontFamily: "Times New Roman",
//                     color: "#000000",
//                     textAlign: "center",
//                     borderBottom: "2px solid #000000",

//                     paddingRight: "3%",
//                   }}
//                 >
//                   {auditormodaldetails.branch +
//                     " & " +
//                     auditormodaldetails.dept}
//                 </TableCell>
//                 <TableCell
//                   sx={{
//                     width: "15%",
//                     backgroundColor: "#003366",
//                     fontSize: "1.5rem",
//                     fontFamily: "Times New Roman",
//                     color: "#FFFFFF",
//                     textAlign: "center",
//                     padding: "0.5rem",
//                     borderBottom: "2px solid #FFFFFF",
//                   }}
//                 >
//                   Auditee
//                 </TableCell>
//                 <TableCell
//                   sx={{
//                     width: "35%",
//                     backgroundColor: "#FAF9F6",
//                     fontSize: "1.35rem",
//                     fontFamily: "Times New Roman",
//                     color: "#000000",
//                     textAlign: "center",
//                     borderBottom: "2px solid #000000",
//                     padding: "0.5rem",
//                   }}
//                 >
//                   {auditormodaldetails.auditee_name}
//                 </TableCell>
//               </TableRow>
//               <TableRow
//                 style={{
//                   borderBottom: "2px solid #000000",
//                   borderTop: "2px solid #000000",
//                 }}
//               >
//                 <TableCell
//                   style={{
//                     width: "15%",
//                     backgroundColor: "#003366",
//                     fontSize: "1.5rem",
//                     fontFamily: "Times New Roman",
//                     color: "#FFFFFF",
//                     textAlign: "center",
//                     padding: "0.5rem",

//                     borderBottom: "2px solid #000000",
//                   }}
//                 >
//                   Date
//                 </TableCell>
//                 <TableCell
//                   sx={{
//                     width: "35%",
//                     backgroundColor: "#FAF9F6",
//                     fontSize: "1.4rem",
//                     fontFamily: "Times New Roman",
//                     color: "#000000",
//                     textAlign: "center",
//                     borderBottom: "2px solid #000000",
//                     padding: "0.5rem",
//                     paddingRight: "3%",
//                   }}
//                 >
//                   {auditormodaldetails.date}
//                 </TableCell>
//                 <TableCell
//                   sx={{
//                     width: "15%",
//                     backgroundColor: "#FAF9F6",
//                     fontSize: "1.5rem",
//                     fontFamily: "Times New Roman",
//                     color: "#000000",
//                     textAlign: "center",
//                     padding: "0.5rem",
//                     borderBottom: "2px solid #000000",
//                     backgroundColor: "#003366",
//                   }}
//                 ></TableCell>
//                 <TableCell
//                   sx={{
//                     width: "30%",
//                     backgroundColor: "#FAF9F6",
//                     fontSize: "1.5rem",
//                     fontFamily: "Times New Roman",
//                     color: "#000000",
//                     textAlign: "right",
//                     borderBottom: "2px solid #000000",
//                     padding: "0.5rem",
//                   }}
//                 >
//                   <Button
//                     variant="outlined"
//                     color="primary"
//                     onClick={handleAddRow}
//                     sx={{ backgroundColor: "#003366", color: "white" }}
//                   >
//                     Add Row
//                   </Button>
//                 </TableCell>
//               </TableRow>
//             </Table>
//           </Grid>

//           <Grid
//             item
//             xs={12}
//             md={12}
//             lg={12}
//             style={{
//               marginTop: "3rem",
//               marginLeft: "1.3rem",
//               marginRight: "1.3rem",
//             }}
//           >
//             <TableContainer>
//               <Table sx={{ width: "100%" }}>
//                 <TableHead>
//                   <TableRow>
//                     <TableCell
//                       rowSpan={2}
//                       style={{
//                         width: "10%",
//                         backgroundColor: "#003366",
//                         fontSize: "1.7rem",
//                         fontFamily: "Times New Roman",
//                         color: "#FFFFFF",
//                         textAlign: "center",
//                         borderRight: "2px solid #ffffff",
//                         padding: "0.5rem",
//                       }}
//                     >
//                       Clause Ref
//                     </TableCell>
//                     <TableCell
//                       rowSpan={2}
//                       style={{
//                         width: "70%",
//                         backgroundColor: "#003366",
//                         fontSize: "1.7rem",
//                         fontFamily: "Times New Roman",
//                         color: "#FFFFFF",
//                         textAlign: "center",
//                         borderRight: "2px solid #ffffff",
//                         padding: "0.5rem",
//                       }}
//                     >
//                       Observation
//                     </TableCell>
//                     <TableCell
//                       colSpan={4}
//                       style={{
//                         width: "20%",
//                         backgroundColor: "#003366",
//                         fontSize: "1.7rem",
//                         fontFamily: "Times New Roman",
//                         textAlign: "center",
//                         color: "#FFFFFF",
//                         padding: "0.5rem",
//                         borderRight: "2px solid #ffffff",
//                       }}
//                     >
//                       Status
//                     </TableCell>
//                     <TableCell
//                       rowSpan={2}
//                       style={{
//                         width: "20%",
//                         backgroundColor: "#003366",
//                         fontSize: "1.3rem",
//                         fontFamily: "Times New Roman",
//                         textAlign: "center",
//                         color: "#FFFFFF",
//                         padding: "0.5rem",
//                       }}
//                     >
//                       Action
//                     </TableCell>
//                   </TableRow>
//                   <TableRow
//                     style={{
//                       backgroundColor: "#003366",
//                     }}
//                   >
//                     <TableCell
//                       style={{
//                         borderBottom: "none",
//                         color: "#FFFFFF",
//                         fontSize: "1.5rem",
//                         textAlign: "center",
//                         borderRight: "2px solid #ffffff",
//                         padding: "0.5rem",
//                       }}
//                     >
//                       O+
//                     </TableCell>
//                     <TableCell
//                       style={{
//                         borderBottom: "none",
//                         color: "#FFFFFF",
//                         fontSize: "1.5rem",
//                         textAlign: "center",
//                         borderRight: "2px solid #ffffff",
//                         padding: "0.5rem",
//                       }}
//                     >
//                       O-
//                     </TableCell>
//                     <TableCell
//                       style={{
//                         borderBottom: "none",
//                         color: "#FFFFFF",
//                         fontSize: "1.5rem",
//                         textAlign: "center",
//                         borderRight: "2px solid #ffffff",
//                         padding: "0.5rem",
//                       }}
//                     >
//                       OI
//                     </TableCell>
//                     <TableCell
//                       style={{
//                         borderBottom: "none",
//                         color: "#FFFFFF",
//                         fontSize: "1.5rem",
//                         textAlign: "center",
//                         padding: "0.5rem",
//                         borderRight: "2px solid #ffffff",
//                       }}
//                     >
//                       NC
//                     </TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {showtablecell &&
//                     showtablecell.map((row, id) => {
//                       return (
//                         <TableRow key={row.id}>
//                           <TableCell
//                             style={{ fontSize: "1.4rem", textAlign: "center" }}
//                           >
//                             <input
//                               type="text"
//                               id={"ClauseRef_" + id}
//                               style={{
//                                 border: "none",
//                                 fontSize: "1.3rem",
//                                 outline: "none",
//                                 //borderBottom: "solid 1px",
//                               }}
//                               placeholder="Type here......."
//                               defaultValue={row.clas_ref}
//                               onInput={(event) => {
//                                 const inputValue = event.target.value;
//                                 const restrictedChars = ["'", '"', "`"];

//                                 if (
//                                   restrictedChars.some((char) =>
//                                     inputValue.includes(char)
//                                   )
//                                 ) {
//                                   event.target.value = inputValue.replace(
//                                     /[\'\"\`]/g,
//                                     ""
//                                   );
//                                 }
//                               }}
//                             ></input>
//                           </TableCell>
//                           <TableCell
//                             style={{ fontSize: "1.4rem", textAlign: "center" }}
//                           >
//                             <input
//                               type="text"
//                               id={"Observation_" + id}
//                               style={{
//                                 border: "none",
//                                 fontSize: "1.3rem",
//                                 outline: "none",
//                                 //borderBottom: "solid 1px",
//                                 width: "100%",
//                               }}
//                               placeholder="Type here......."
//                               defaultValue={row.obs}
//                               onInput={(event) => {
//                                 const inputValue = event.target.value;
//                                 const restrictedChars = ["'", '"', "`"];

//                                 if (
//                                   restrictedChars.some((char) =>
//                                     inputValue.includes(char)
//                                   )
//                                 ) {
//                                   event.target.value = inputValue.replace(
//                                     /[\'\"\`]/g,
//                                     ""
//                                   );
//                                 }
//                               }}
//                             ></input>
//                           </TableCell>

//                           <TableCell style={{ textAlign: "center" }}>
//                             {row.status == "O+" ? (
//                               <input
//                                 id={"CheckPointOP_" + id}
//                                 type="radio"
//                                 style={{ width: "1.5rem", height: "1.5rem" }}
//                                 name={"AuditorObs" + id}
//                                 defaultChecked={true}
//                               ></input>
//                             ) : (
//                               <input
//                                 id={"CheckPointOP_" + id}
//                                 type="radio"
//                                 style={{ width: "1.5rem", height: "1.5rem" }}
//                                 name={"AuditorObs" + id}
//                               ></input>
//                             )}
//                           </TableCell>
//                           <TableCell style={{ textAlign: "center" }}>
//                             {row.status == "O-" ? (
//                               <input
//                                 id={"CheckPointON_" + id}
//                                 type="radio"
//                                 style={{ width: "1.5rem", height: "1.5rem" }}
//                                 name={"AuditorObs" + id}
//                                 defaultChecked={true}
//                               ></input>
//                             ) : (
//                               <input
//                                 id={"CheckPointON_" + id}
//                                 type="radio"
//                                 style={{ width: "1.5rem", height: "1.5rem" }}
//                                 name={"AuditorObs" + id}
//                               ></input>
//                             )}
//                           </TableCell>
//                           <TableCell style={{ textAlign: "center" }}>
//                             {row.status == "OI" ? (
//                               <input
//                                 id={"CheckPointOI_" + id}
//                                 type="radio"
//                                 style={{ width: "1.5rem", height: "1.5rem" }}
//                                 name={"AuditorObs" + id}
//                                 defaultChecked={true}
//                               ></input>
//                             ) : (
//                               <input
//                                 id={"CheckPointOI_" + id}
//                                 type="radio"
//                                 style={{ width: "1.5rem", height: "1.5rem" }}
//                                 name={"AuditorObs" + id}
//                               ></input>
//                             )}
//                           </TableCell>
//                           <TableCell style={{ textAlign: "center" }}>
//                             {row.status == "NC" ? (
//                               <input
//                                 id={"CheckPointNC_" + id}
//                                 type="radio"
//                                 style={{ width: "1.5rem", height: "1.5rem" }}
//                                 name={"AuditorObs" + id}
//                                 defaultChecked={true}
//                               ></input>
//                             ) : (
//                               <input
//                                 id={"CheckPointNC_" + id}
//                                 type="radio"
//                                 style={{ width: "1.5rem", height: "1.5rem" }}
//                                 name={"AuditorObs" + id}
//                               ></input>
//                             )}
//                           </TableCell>
//                           <TableCell>
//                             <IconButton
//                               sx={{ color: "red" }}
//                               onClick={() => handleDeleteRow(row.id)}
//                               aria-label="delete"
//                             >
//                               <DeleteIcon />
//                             </IconButton>
//                           </TableCell>
//                         </TableRow>
//                       );
//                     })}
//                 </TableBody>
//               </Table>
//             </TableContainer>
//           </Grid>
//           <Grid
//             container
//             item
//             xs={12}
//             md={12}
//             lg={12}
//             justifyContent="center"
//             direction="row"
//             style={{ paddingTop: "1rem" }}
//           >
//             <Grid
//               item
//               xs={1}
//               style={{
//                 backgroundColor: "#003366",
//                 justifyContent: "center",
//                 textAlign: "center",
//                 borderRadius: "5px",
//               }}
//             >
//               <Button
//                 sx={{
//                   color: "#FFFFFF",
//                   height: 50,
//                   width: "100%",
//                   "&:hover": {
//                     backgroundColor: `${themes.bgColor.hover}`,
//                   },
//                 }}
//               >
//                 Edit
//               </Button>
//             </Grid>
//             <Grid
//               item
//               xs={1}
//               style={{
//                 backgroundColor: "#003366",
//                 justifyContent: "center",
//                 textAlign: "center",
//                 borderRadius: "5px",
//                 marginLeft: "2rem",
//               }}
//             >
//               <Button
//                 sx={{
//                   color: "#FFFFFF",
//                   height: 50,
//                   width: "100%",
//                   "&:hover": {
//                     backgroundColor: `${themes.bgColor.hover}`,
//                   },
//                 }}
//                 onClick={(e) => {
//                   saveAuditorObs(
//                     auditormodaldetails.audit_id,
//                     auditormodaldetails.branch,
//                     auditormodaldetails.dept
//                   );
//                 }}
//               >
//                 Save
//               </Button>
//             </Grid>
//             <Grid
//               item
//               xs={1}
//               style={{
//                 backgroundColor: "#003366",
//                 justifyContent: "center",
//                 textAlign: "center",
//                 borderRadius: "5px",
//                 marginLeft: "2rem",
//               }}
//             >
//               <Button
//                 sx={{
//                   color: "#FFFFFF",
//                   height: 50,
//                   width: "100%",
//                   "&:hover": {
//                     backgroundColor: `${themes.bgColor.hover}`,
//                   },
//                 }}
//                 onClick={(e) => {
//                   submitAuditorObs(
//                     auditormodaldetails.audit_id,
//                     auditormodaldetails.branch,
//                     auditormodaldetails.dept
//                   );
//                 }}
//               >
//                 Submit
//               </Button>
//             </Grid>
//           </Grid>
//         </Box>
//       </Modal>

//       <Grid
//         item
//         xs={12}
//         md={12}
//         lg={12}
//         sx={{ marginLeft: "1.3rem", marginRight: "1.3rem" }}
//       >
//         <Paper elevation={4} sx={{ padding: 1 }}>
//           <Grid container item xs={12} md={12} lg={12}>
//             <Grid
//               container
//               justifyContent="center"
//               alignContent="center"
//               alignItems="center"
//               spacing={2}
//             >
//               <Grid item xs={12} md={6} lg={3} sx={{ paddingLeft: "1rem" }}>
//                 <FormControl>
//                   <LocalizationProvider dateAdapter={AdapterDayjs}>
//                     <DatePicker
//                       slotProps={{
//                         textField: {
//                           InputProps: {
//                             disableUnderline: true,
//                           },

//                           variant: "standard",
//                           sx: {
//                             width: "30%",
//                             "& .MuiInputBase-input": {
//                               font: "unset !important",
//                               fontSize: "1.5rem !important",
//                               paddingTop: "0.5rem",
//                               color: "#000000",
//                             },
//                           },
//                         },
//                         layout: {
//                           sx: {
//                             [`.${pickersLayoutClasses.toolbar}`]: {
//                               "& .MuiPickersLayout-toolbar": {
//                                 fontSize: "1.2rem !important",
//                               },
//                             },
//                             [`.${pickersLayoutClasses.contentWrapper}`]: {
//                               "& .MuiPickersYear-yearButton ": {
//                                 fontSize: "1.2rem !important",
//                               },
//                             },
//                           },
//                         },
//                       }}
//                       inputFormat="yyyy"
//                       views={["year"]}
//                       value={year}
//                       onChange={(newYear) => {
//                         handleChangeYear(newYear);
//                       }}
//                     />
//                   </LocalizationProvider>
//                 </FormControl>
//               </Grid>
//               <Grid item xs={12} md={6} lg={3}>
//                 <FormControl variant="standard">
//                   <Select
//                     sx={{
//                       fontSize: "1.4rem",
//                       fontFamily: "Times New Roman",
//                       "& .MuiSvgIcon-root": {
//                         width: "1.2em",
//                         height: "1.2em",
//                       },
//                     }}
//                     labelId="demo-simple-select-label"
//                     id="demo-simple-select"
//                     value={auditId}
//                     onChange={(e) => {
//                       handleChangeAuditId(e.target.value);
//                       setAuditIdNum(e.target.value);
//                     }}
//                     disableUnderline
//                   >
//                     {auditIdList.map((id, key) => {
//                       return (
//                         <MenuItem
//                           style={{
//                             fontSize: "1.3rem ",
//                             fontFamily: "Times New Roman",
//                           }}
//                           key={key}
//                           value={id.monthid}
//                           name={id.month}
//                         >
//                           {id.month}
//                         </MenuItem>
//                       );
//                     })}
//                   </Select>
//                 </FormControl>
//               </Grid>
//               <Grid
//                 item
//                 xs={12}
//                 md={6}
//                 lg={3}
//                 sx={{
//                   fontFamily: "Times New Roman",
//                   fontSize: "1.3rem",
//                 }}
//               >
//                 IQA : {auditIdnum}
//               </Grid>
//               <Grid item xs={12} md={6} lg={3}>
//                 <TextField
//                   type="text"
//                   variant="standard"
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   placeholder="Search....."
//                   autoComplete="off"
//                   style={{
//                     width: "80%",
//                     height: "45px",

//                     marginRight: "2rem",
//                     border: " 3px solid #003366",
//                     borderRadius: "20px",
//                     color: "#000000",
//                     padding: "5px 15px",
//                   }}
//                   InputProps={{
//                     disableUnderline: true,
//                     endAdornment: (
//                       <InputAdornment position="end">
//                         <IconButton>
//                           <SearchIcon
//                             style={{
//                               width: "1.5em",
//                               height: "1.5em",
//                               color: "#003366",
//                             }}
//                           />
//                         </IconButton>
//                       </InputAdornment>
//                     ),
//                   }}
//                   inputProps={{ style: { fontSize: "1.3rem" } }}
//                 />
//               </Grid>
//             </Grid>
//           </Grid>
//         </Paper>
//       </Grid>

//       <Grid
//         item
//         xs={12}
//         md={12}
//         lg={12}
//         sx={{
//           paddingLeft: "1.3rem",
//           paddingRight: "1.3rem",
//           marginTop: "1rem",
//         }}
//       >
//         <Paper elevation={2}>
//           <TableContainer style={{ maxHeight: 800 }}>
//             <Table stickyHeader sx={{ width: "100%", padding: 1 }}>
//               <TableHead>
//                 <TableRow>
//                   {Columns &&
//                     Columns.map((item) => (
//                       <TableCell
//                         key={item.label}
//                         align={item.align}
//                         style={{
//                           width: item.width,
//                           fontFamily: "Times New Roman",
//                           fontSize: "1.5rem",
//                           backgroundColor: "#3973ac",
//                           color: "#FFFFFF",
//                         }}
//                       >
//                         {item.label}
//                       </TableCell>
//                     ))}
//                 </TableRow>
//               </TableHead>
//               {filteredData &&
//                 filteredData
//                   .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//                   .map((row, parentId) => {
//                     return (
//                       <TableBody key={parentId}>
//                         <TableRow>
//                           <TableCell
//                             style={{
//                               textAlign: "left",

//                               fontSize: "1.15rem",
//                               fontFamily: "Times New Roman",
//                               borderBottom: "1px solid rgb(63, 114, 175,0.3)",
//                             }}
//                           >
//                             {row.date}
//                           </TableCell>
//                           <TableCell
//                             style={{
//                               textAlign: "left",

//                               fontSize: "1.15rem",
//                               fontFamily: "Times New Roman",
//                               borderBottom: "1px solid rgb(63, 114, 175,0.3)",
//                             }}
//                           >
//                             {row.branch}
//                           </TableCell>

//                           <TableCell
//                             style={{
//                               textAlign: "left",

//                               fontSize: "1.25rem",
//                               fontFamily: "Times New Roman",
//                               borderBottom: "1px solid rgb(63, 114, 175,0.3)",
//                             }}
//                           >
//                             {row.dept}
//                           </TableCell>

//                           <TableCell
//                             style={{
//                               textAlign: "left",

//                               fontSize: "1.25rem",
//                               fontFamily: "Times New Roman",
//                               borderBottom: "1px solid rgb(63, 114, 175,0.3)",
//                             }}
//                           >
//                             {row.from_time} - {row.to_time}
//                           </TableCell>

//                           <TableCell
//                             style={{
//                               textAlign: "left",
//                               fontSize: "1.2rem",
//                               fontFamily: "Times New Roman",
//                               borderBottom: "1px solid rgb(63, 114, 175,0.3)",
//                               whiteSpace: "nowrap",
//                             }}
//                           >
//                             {row.auditor}

//                             {row.auditor_num === "1" ? (
//                               <Button
//                                 style={{
//                                   padding: 0,
//                                   float: "right",
//                                 }}
//                               >
//                                 {row.obs_start == "2" ||
//                                 row.obs_start == "4" ? (
//                                   <CheckCircleIcon
//                                     style={{ color: "green" }}
//                                     // onClick={() => {
//                                     //   toggleMrDetails(
//                                     //     parentId,
//                                     //     row.audit_id,
//                                     //     row.branch,
//                                     //     row.dept,
//                                     //     "1",
//                                     //     "Auditor"
//                                     //   );
//                                     // }}
//                                   />
//                                 ) : (
//                                   <React.Fragment>
//                                     {row.obs_start == "1" ? (
//                                       <RadioButtonChecked
//                                         style={{ color: "red" }}
//                                         onClick={(e) => {
//                                           handleAuditorDetails(
//                                             row.audit_id,
//                                             row.branch,
//                                             row.dept
//                                           );
//                                         }}
//                                       />
//                                     ) : (
//                                       <RadioButtonChecked
//                                         style={{ color: "red" }}
//                                         // onClick={(e) => {
//                                         //   toggleTableAuditor(
//                                         //     parentId,
//                                         //     row.audit_id,
//                                         //     row.branch,
//                                         //     row.dept,
//                                         //     "1"
//                                         //   );
//                                         // }}
//                                       />
//                                     )}
//                                   </React.Fragment>
//                                 )}
//                               </Button>
//                             ) : (
//                               <Button
//                                 disabled
//                                 style={{ padding: 0, float: "right" }}
//                               >
//                                 {row.obs_start == "2" ||
//                                 row.obs_start == "4" ? (
//                                   <CheckCircleIcon />
//                                 ) : (
//                                   <React.Fragment>
//                                     {row.obs_start == "1" ? (
//                                       <RadioButtonChecked
//                                         style={{ color: "red" }}
//                                       />
//                                     ) : (
//                                       <RadioButtonChecked
//                                         style={{ color: "red" }}
//                                       />
//                                     )}
//                                   </React.Fragment>
//                                 )}
//                               </Button>
//                             )}
//                           </TableCell>
//                           <TableCell
//                             style={{
//                               textAlign: "left",

//                               fontSize: "1.2rem",
//                               fontFamily: "Times New Roman",
//                               whiteSpace: "nowrap",
//                               borderBottom: "1px solid rgb(63, 114, 175,0.3)",
//                             }}
//                           >
//                             {row.auditee}
//                             {row.auditee_num === "1" ? (
//                               <Button style={{ padding: 0, float: "right" }}>
//                                 {row.auditee_start == "0" ? (
//                                   <RadioButtonUncheckedIcon />
//                                 ) : (
//                                   <React.Fragment>
//                                     {row.auditee_start == "1" ? (
//                                       <RadioButtonChecked
//                                         style={{ color: "red" }}
//                                         // onClick={(e) => {
//                                         //   AuditeeDetailsTable(
//                                         //     parentId,
//                                         //     row.audit_id,
//                                         //     row.branch,
//                                         //     row.dept,
//                                         //     "1"
//                                         //   );
//                                         // }}
//                                       />
//                                     ) : (
//                                       <CheckCircleIcon
//                                         style={{ color: "green" }}
//                                         //   onClick={(e) => {
//                                         //     toggleAuditeeViewFinal(
//                                         //       parentId,
//                                         //       row.audit_id,
//                                         //       row.branch,
//                                         //       row.dept,
//                                         //       "1"
//                                         //     );
//                                         //   }}
//                                       />
//                                     )}
//                                   </React.Fragment>
//                                 )}
//                               </Button>
//                             ) : (
//                               <Button
//                                 disabled
//                                 style={{ padding: 0, float: "right" }}
//                               >
//                                 {row.auditee_start == "0" ? (
//                                   <RadioButtonUncheckedIcon />
//                                 ) : (
//                                   <React.Fragment>
//                                     {row.auditee_start == "1" ? (
//                                       <RadioButtonChecked />
//                                     ) : (
//                                       <CheckCircleIcon
//                                         style={{ color: "green" }}
//                                       />
//                                     )}
//                                   </React.Fragment>
//                                 )}
//                               </Button>
//                             )}
//                           </TableCell>
//                           <TableCell
//                             style={{
//                               textAlign: "left",

//                               fontSize: "1.2rem",
//                               fontFamily: "Times New Roman",
//                               whiteSpace: "nowrap",
//                               borderBottom: "1px solid rgb(63, 114, 175,0.3)",
//                             }}
//                           >
//                             {row.mr}
//                             {row.mr_num === "1" ? (
//                               <Button style={{ padding: 0, float: "right" }}>
//                                 {row.mr_start == "0" ? (
//                                   <RadioButtonUncheckedIcon />
//                                 ) : (
//                                   <React.Fragment>
//                                     {row.mr_start == "1" ? (
//                                       <RadioButtonChecked
//                                       // onClick={(e) => {
//                                       //   toggleMrDetails(
//                                       //     parentId,
//                                       //     row.audit_id,
//                                       //     row.branch,
//                                       //     row.dept,
//                                       //     "1"
//                                       //   );
//                                       // }}
//                                       />
//                                     ) : (
//                                       <CheckCircleIcon />
//                                     )}
//                                   </React.Fragment>
//                                 )}
//                               </Button>
//                             ) : (
//                               <Button
//                                 disabled
//                                 style={{ padding: 0, float: "right" }}
//                               >
//                                 {row.mr_start == "0" ? (
//                                   <RadioButtonUncheckedIcon />
//                                 ) : (
//                                   <React.Fragment>
//                                     {row.mr_start == "1" ? (
//                                       <RadioButtonChecked />
//                                     ) : (
//                                       <CheckCircleIcon />
//                                     )}
//                                   </React.Fragment>
//                                 )}
//                               </Button>
//                             )}
//                           </TableCell>
//                         </TableRow>
//                       </TableBody>
//                     );
//                   })}
//             </Table>
//           </TableContainer>
//           <TablePagination
//             rowsPerPageOptions={[10, 20, 30]}
//             component="div"
//             count={filteredData.length}
//             rowsPerPage={rowsPerPage}
//             page={page}
//             onPageChange={handleChangePage}
//             onRowsPerPageChange={handleChangeRowsPerPage}
//           />
//         </Paper>
//       </Grid>
//     </React.Fragment>
//   );
// };

// export default Observation;
