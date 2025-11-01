// import React, { useState, useEffect } from "react";
// import AuditNavBar from "../Containers/AuditNavBar";
// import {
//   GridPaper,
//   GridPaper2,
//   GridPaper3,
//   StyledTableCell,
//   StyledTableRow,
//   TabHeading,
//   TabPan,
// } from "../Styles/Styles";
// import Grid from "@mui/material/Grid";
// import Paper from "@mui/material/Paper";
// import {
//   Table,
//   TableBody,
//   TableContainer,
//   TableRow,
//   TableHead,
//   FormControl,
//   Typography,
//   Button,
//   Autocomplete,
//   TextField,
//   TableCell,
//   Modal,
//   IconButton,
// } from "@mui/material";
// import {
//   DatePicker,
//   LocalizationProvider,
//   pickersLayoutClasses,
// } from "@mui/x-date-pickers";
// import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
// import { MobileTimePicker } from "@mui/x-date-pickers/MobileTimePicker";
// import { DemoContainer, DemoItem } from "@mui/x-date-pickers/internals/demo";
// import { themes } from "../Themes/theme";
// import axios from "axios";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import MenuItem from "@mui/material/MenuItem";
// import InfoIcon from "@mui/icons-material/Info";
// import Select from "@mui/material/Select";
// import Calendar from "react-calendar";
// import "react-calendar/dist/Calendar.css";
// import { parse } from "date-fns";
// import Calender from "./Calender";
// import Box from "@mui/material/Box";
// import CloseIcon from "@mui/icons-material/Close";
// import TabContext from "@mui/lab/TabContext";
// import TabList from "@mui/lab/TabList";
// import TabPanel from "@mui/lab/TabPanel";

// import scheduled from "./scheduled";
// import Scheduled from "./scheduled";
// import Inprogress from "./Inprogress";
// import Completed from "./Completed ";

// const style = {
//   position: "absolute",
//   top: "50%",
//   left: "50%",
//   transform: "translate(-50%, -50%)",
//   width: "95%",
//   height: "90%",
//   bgcolor: "background.paper",

//   boxShadow: 24,
//   p: 4,
// };

// const styleIcon = {
//   top: 3,
//   right: 3,
//   position: "fixed",
//   color: "red",
// };
// const columnData = [
//   { label: "Date", align: "center", width: "15%" },
//   { label: "Time", align: "center", width: "30%" },
//   { label: "Duration", align: "center", width: "15%" },
//   { label: "Branch", align: "center", width: "20%" },
//   // { label: "Department", align: "center", width: "12.5%" },
//   // { label: "Auditee", align: "center", width: "12.5%" },
//   // { label: "Auditor", align: "center", width: "12.5%" },
//   { label: "Info", align: "center", width: "20%" },
// ];

// const Auditor = () => {
//   const [date, setDate] = useState("");
//   const [year, setYear] = useState("");
//   const [fromTime, setFromTime] = useState("");
//   const [toTime, setToTime] = useState("");
//   const [addfromTime, setAddFromTime] = useState("");
//   const [addtoTime, setAddToTime] = useState("");
//   const [plan, setPlan] = useState([]);
//   const [makeItem, setMakeItem] = useState([]);

//   const [rowsData, setRowsData] = useState([]);

//   const [enggname, setEnggName] = useState("");
//   const [selectedAuditeeOptions, setSelectedAuditeeOptions] = useState([]);
//   const [selectedAuditorOptions, setSelectedAuditorOptions] = useState([]);
//   const [value, setValue] = React.useState("1");
//   const [value2, setValue2] = React.useState("3");

//   const [modalOpen, setOpenModal] = useState(false);
//   const [modalData, setModalData] = useState([]);
//   const [Gbranch, setGbranch] = useState("");
//   const [GrowID, setGrowID] = useState("");

//   const handleChange = (event, newValue) => {
//     setValue(newValue);
//   };
//   const handleChange2 = (event, newValue) => {
//     setValue2(newValue);
//   };

//   const today = new Date();
//   const days = today.getDate();
//   const months = today.getMonth() + 1;
//   const years = today.getFullYear();
//   // alert(years + "-" + months + "-" + days);

//   const handleChangeYear = (abc) => {
//     var date = new Date(abc);
//     console.log(date.getFullYear());
//     setYear(abc);

//     let userObj = {
//       json_type: "get plan",
//       year: date.getFullYear(),
//     };
//     console.log(userObj);
//     axios
//       .post(
//         " http://13.234.151.97:8080/InHouseAPI.svc/Get__audit__masters",
//         JSON.stringify(userObj),
//         {
//           headers: { "Content-Type": "application/x-www-form-urlencoded" },
//         }
//       )
//       .then((response) => {
//         console.log(response.data);

//         let monthItem = JSON.parse(response.data).data.map((item) => ({
//           plan: item.plan_1,
//           plant: item.plant_1_id,
//         }));
//         setMakeItem(monthItem);
//         handleChangeMonth(JSON.parse(response.data).data[1].plant_1_id);
//         console.log(monthItem);
//       });
//     let userStr = JSON.stringify(userObj);
//     console.log(userStr);
//   };

//   const handleDateChange = (id) => {
//     // alert(id);
//     document.getElementById(id);
//     const dates = new Date(id);
//     const day = dates.getDate();
//     const month = dates.getMonth() + 1;
//     const year = dates.getFullYear();
//     setDate(year + "-" + month + "-" + day);
//     console.log(year + "-" + month + "-" + day);
//     // setDate(id);
//     // console.log(id);
//   };

//   // const handleDuration = (time1, time2) => {
//   //   let from = new Date(time1);
//   //   let to = new Date(time2);
//   //   let fromString = from.toLocaleString();
//   //   // let fromampm = fromString.slice(-2);
//   //   let toString = to.toLocaleString();
//   //   // let toampm = toString.slice(-2);

//   //   let fromHours = from.getHours();
//   //   let toHours = to.getHours();
//   //   let fromMins = from.getMinutes();
//   //   let toMins = to.getMinutes();
//   //   let dur = toHours * 60 + toMins - (fromHours * 60 + fromMins);
//   //   let hours = dur <= 60 ? "0" : dur / 60;
//   //   const str = hours.toString();
//   //   const res = str.split(".")[0];
//   //   let minutes = dur % 60;
//   //   setDuration(res + ":" + minutes);
//   //   console.log(hours + ":" + minutes);
//   // };
//   const handleFromTimeChange = (time, id) => {
//     document.getElementById(id);

//     var ampm = time.$H >= 12 ? "PM" : "AM";
//     console.log(time.$H + ":" + time.$m + " " + ampm);
//     // time = time % 12;
//     // time = time ? time : 12; // Handle midnight as 12

//     // Print the AMPM value
//     console.log("AMPM value: " + ampm);

//     setFromTime(time.$H + ":" + time.$m + " " + ampm);
//   };
//   const handleToTimeChange = (time, id) => {
//     document.getElementById(id);
//     var ampm = time.$H >= 12 ? "PM" : "AM";
//     console.log(time.$H + ":" + time.$m + " " + ampm);

//     console.log("AMPM value: " + ampm);
//     setToTime(time.$H + ":" + time.$m + " " + ampm);
//   };
//   const handleAddFromTimeChange = (time, id) => {
//     document.getElementById(id);
//     var ampm = time.$H >= 12 ? "PM" : "AM";
//     console.log(time.$H + ":" + time.$m + " " + ampm);

//     console.log("AMPM value: " + ampm);

//     setAddFromTime(time.$H + ":" + time.$m + " " + ampm);
//   };
//   const handleAddToTimeChange = (time, id) => {
//     document.getElementById(id);
//     var ampm = time.$H >= 12 ? "PM" : "AM";
//     console.log(time.$H + ":" + time.$m + " " + ampm);

//     console.log("AMPM value: " + ampm);

//     setAddToTime(time.$H + ":" + time.$m + " " + ampm);
//   };

//   const handleChangeMonth = (plan, audit) => {
//     setPlan(audit);
//     // // alert(value);
//     // alert(audit);
//     // console.log(plan);
//     var date = new Date(year);
//     console.log(date.getFullYear());

//     let userObj = {
//       json_type: " get audit branch",
//       year: date.getFullYear(),
//       audit_id: audit,
//     };
//     console.log(userObj);
//     axios
//       .post(
//         " http://13.234.151.97:8080/InHouseAPI.svc/Get__audit__masters",
//         JSON.stringify(userObj),
//         {
//           headers: { "Content-Type": "application/x-www-form-urlencoded" },
//         }
//       )
//       .then((response) => {
//         console.log(response.data);

//         let TableRowData = JSON.parse(response.data).data.map((item) => ({
//           date: item.date,
//           fromtime: item.from_time,
//           totime: item.to_time,
//           duration: item.duration,
//           branch: item.branch,
//         }));

//         setRowsData(TableRowData);

//         console.log(TableRowData);
//       });
//   };

//   const handleShowTable = (e, branch) => {
//     document.getElementById("RowIDValue" + e).style.display = "block";
//     // alert(branch);
//   };
//   const handleHideTable = (e) => {
//     document.getElementById("RowIDValue" + e).style.display = "none";
//     // setShowTable(false);
//   };
//   const handleChangeAuditeEngg = (event, value) => {
//     setSelectedAuditeeOptions(value);
//     console.log(value);
//   };
//   const handleChangeAuditorEngg = (event, value) => {
//     setSelectedAuditorOptions(value);
//     console.log(value);
//   };

//   useEffect(() => {
//     axios
//       .get(
//         "https://travel-api.schwingstetterindia.com/IpSrvc.svc/manager_list",
//         {
//           headers: { "Content-Type": "application/x-www-form-urlencoded" },
//         }
//       )
//       .then((response) => {
//         console.log(response.data);
//         var data = JSON.parse(response.data);
//         var appno; //document.getElementById("ApproverList");

//         for (var x = 0; x < data.length; x++) {
//           var option = document.createElement("option");
//           appno += "<option>" + data[x].m_n + "</option>";
//         }
//         document.getElementById("ApproverList").innerHTML = appno;
//         console.log(data);
//         setEnggName(data);
//       });
//     // handleSearch();
//     // handleSoftSearch();
//     var year = new Date();
//     setYear(year);
//     // alert(year.getFullYear());
//     handleChangeYear(year);
//   }, []);

//   const handleSubmit = (count) => {
//     // alert(count);
//     var ListData = [];
//     var id = GrowID;
//     //alert(GrowID);
//     for (var x = 0; x < count; x++) {
//       //alert(x);
//       if (document.getElementById("SubFromTime_" + x).value == "") {
//         alert("Select From Time.!");
//         document.getElementById("SubFromTime_" + x).focus();
//         return;
//       } else if (document.getElementById("SubToTime_" + x).value == "") {
//         alert("Select To Time.!");
//         document.getElementById("SubToTime_" + x).focus();
//         return;
//       } else if (document.getElementById("SubAuditee_" + x).value == "") {
//         alert("Select Auditee Name.!");
//         document.getElementById("SubAuditee_" + x).focus();
//         return;
//       } else if (document.getElementById("SubAuditor_" + x).value == "") {
//         alert("Select Auditor Name.!");
//         document.getElementById("SubAuditor_" + x).focus();
//         return;
//       } else {
//         ListData.push({
//           dept: document.getElementById("SubDept_" + x).value,
//           dept_fr_time: document.getElementById("SubFromTime_" + x).value,
//           dept_to_time: document.getElementById("SubToTime_" + x).value,
//           dept_dur: "2",
//           audite_name: document
//             .getElementById("SubAuditee_" + x)
//             .value.split("-")[0]
//             .trim(),
//           audite_no: document
//             .getElementById("SubAuditee_" + x)
//             .value.split("-")[1]
//             .trim(),
//           auditor_name: document
//             .getElementById("SubAuditor_" + x)
//             .value.split("-")[0]
//             .trim(),
//           auditor_no: document
//             .getElementById("SubAuditor_" + x)
//             .value.split("-")[1]
//             .trim(),
//         });
//       }
//     }
//     if (ListData.length != 0) {
//       let userObj = {
//         json_type: "audit branch",
//         audit_id: plan,
//         date: document.getElementById("MainDate_" + id).value,
//         from_time: document.getElementById("MainFromTime_" + id).value,
//         to_time: document.getElementById("MainToTime_" + id).value,
//         duration: "2",
//         branch: Gbranch,
//         emp_name: sessionStorage.getItem("emp_name"),
//         emp_no: sessionStorage.getItem("emp_no"),
//         data: ListData,
//       };
//       console.log(userObj);
//       axios
//         .post(
//           " http://13.234.151.97:8080/InHouseAPI.svc/schdule__audit",
//           JSON.stringify(userObj),
//           {
//             headers: { "Content-Type": "application/x-www-form-urlencoded" },
//           }
//         )
//         .then((response) => {
//           console.log(response.data);
//           if (JSON.parse(response.data).json_sts === "1") {
//             alert("Schduled Successfully.");
//             handleClose();
//             handleChangeYear(year);
//           } else if (JSON.parse(response.data).json_sts === "2") {
//             alert(JSON.parse(response.data).error_msg);
//             //setRowsData([]);
//           } else {
//             alert(JSON.parse(response.data).error_msg);
//           }
//         });
//     }
//   };

//   const handleInfo = (plan, branch, id) => {
//     // alert(plan);
//     // alert(branch);
//     // alert(id);

//     if (document.getElementById("MainDate_" + id).value == "") {
//       alert("Select Date.!");
//       document.getElementById("MainDate_" + id).focus();
//       return;
//     } else if (document.getElementById("MainFromTime_" + id).value == "") {
//       alert("Select From Time.!");
//       document.getElementById("MainFromTime_" + id).focus();
//       return;
//     } else if (document.getElementById("MainToTime_" + id).value == "") {
//       alert("Select To Time.!");

//       document.getElementById("MainToTime_" + id).focus();
//     } else {
//       setGbranch(branch);
//       setGrowID(id);
//       const getDept = {
//         json_type: "get audit dept",
//         branch: branch,
//         audit_id: plan,
//       };
//       axios
//         .post(
//           " http://13.234.151.97:8080/InHouseAPI.svc/Get__audit__masters",
//           JSON.stringify(getDept),
//           {
//             headers: { "Content-Type": "application/x-www-form-urlencoded" },
//           }
//         )
//         .then((response) => {
//           console.log(response.data);
//           let TableRowmodalData = JSON.parse(response.data).data.map(
//             (item) => ({
//               id: item.id,
//               dept: item.dept,
//               from_time: item.from_time,
//               to_time: item.to_time,
//               duration: item.duration,
//               auditee: item.auditee,
//               auditor: item.auditor,
//             })
//           );
//           setModalData(TableRowmodalData);
//           console.log(TableRowmodalData);
//         });

//       setOpenModal(true);
//     }
//   };

//   const handleClose = () => {
//     setOpenModal(false);
//   };

//   return (
//     <React.Fragment>
//       <div>
//         <datalist id="ApproverList"></datalist>
//         <AuditNavBar />
//         <Box sx={{ width: "100%", typography: "body1", padding: "0px 1rem" }}>
//           <TabContext value={value}>
//             <Box sx={{ border: "none", innerHeight: 300 }}>
//               <TabList
//                 onChange={handleChange}
//                 aria-label="lab API tabs example"
//               >
//                 <TabHeading
//                   label="AUDIT1"
//                   value="1"
//                   onClick={() => {
//                     handleChangeMonth(makeItem[0].plan, makeItem[0].plant);
//                   }}
//                 />
//                 <TabHeading
//                   label="AUDIT2"
//                   value="2"
//                   onClick={() => {
//                     handleChangeMonth(makeItem[0].plan, makeItem[1].plant);
//                   }}
//                 />
//               </TabList>
//             </Box>
//             <TabPan value="1">
//               <Box
//                 sx={{ width: "100%", typography: "body1", padding: "0px 1rem" }}
//               >
//                 <TabContext value={value2}>
//                   <Box sx={{ border: "none", innerHeight: 300 }}>
//                     <TabList
//                       onChange={handleChange2}
//                       aria-label="lab API tabs example"
//                     >
//                       <TabHeading label="Schedule" value="3" />
//                       <TabHeading label="Scheduled" value="4" />
//                       <TabHeading label="Inprogress" value="5" />
//                       <TabHeading label="Complete" value="6" />
//                     </TabList>
//                   </Box>
//                   <TabPan value="3">
//                     <Grid item xs={12}>
//                       <GridPaper>
//                         <Grid
//                           style={{
//                             width: "50%",
//                             display: "flex",
//                             alignItems: "center",
//                             justifyContent: "right",
//                             paddingRight: "10rem",
//                             color: "#000000",
//                             fontSize: "1.5rem",
//                             fontFamily: "Times New Roman",
//                           }}
//                         >
//                           Audit schedule -
//                           <FormControl
//                             sx={{
//                               width: 140,
//                               paddingLeft: "1rem",
//                             }}
//                             size="small"
//                           >
//                             <LocalizationProvider dateAdapter={AdapterDateFns}>
//                               <DatePicker
//                                 slotProps={{
//                                   textField: {
//                                     InputProps: {
//                                       disableUnderline: true,
//                                     },

//                                     variant: "standard",
//                                     sx: {
//                                       "& .MuiInputBase-input": {
//                                         font: "unset !important",
//                                         fontSize: "1.5rem !important",
//                                         paddingTop: "0.5rem",
//                                         color: "#000000",
//                                       },
//                                     },
//                                   },
//                                   layout: {
//                                     sx: {
//                                       [`.${pickersLayoutClasses.toolbar}`]: {
//                                         "& .MuiPickersLayout-toolbar": {
//                                           fontSize: "1.2rem !important",
//                                         },
//                                       },
//                                       [`.${pickersLayoutClasses.contentWrapper}`]:
//                                         {
//                                           "& .MuiPickersYear-yearButton ": {
//                                             fontSize: "1.2rem !important",
//                                           },
//                                         },
//                                     },
//                                   },
//                                 }}
//                                 inputFormat="yyyy"
//                                 views={["year"]}
//                                 minDate={new Date("2018-01-01")}
//                                 maxDate={new Date("2033-01-01")}
//                                 value={year}
//                                 onChange={handleChangeYear}
//                               />
//                             </LocalizationProvider>
//                           </FormControl>
//                         </Grid>
//                         <Grid
//                           style={{
//                             width: "20%",
//                             display: "flex",
//                             alignItems: "center",
//                             justifyContent: "right",
//                           }}
//                         >
//                           <FormControl
//                             variant="standard"
//                             size="small"
//                             sx={{ width: 140 }}
//                           >
//                             <Select
//                               labelId="demo-simple-select-label"
//                               id="demo-simple-select 2"
//                               value={plan}
//                               onChange={(e) => {
//                                 handleChangeMonth(e.target.value);
//                               }}
//                               disableUnderline
//                               sx={{
//                                 "& .MuiSvgIcon-root": {
//                                   color: "#000000",
//                                 },
//                                 fontSize: "1.5rem",
//                                 fontFamily: "Times New Roman",
//                                 color: "#000000",
//                               }}
//                               MenuProps={{
//                                 disableScrollLock: true,
//                               }}
//                             >
//                               {makeItem.map((id, key) => {
//                                 return (
//                                   <MenuItem
//                                     sx={{
//                                       fontSize: "1.3rem",
//                                       fontFamily: "Times New Roman",
//                                     }}
//                                     key={key}
//                                     value={id.plant}
//                                   >
//                                     {makeItem[0].plan}
//                                   </MenuItem>
//                                 );
//                               })}
//                             </Select>
//                           </FormControl>
//                         </Grid>
//                       </GridPaper>
//                     </Grid>

//                     <Grid
//                       item
//                       container
//                       direction="row"
//                       justifyContent="center"
//                       spacing={1}
//                       style={
//                         {
//                           // paddingLeft: "1.3rem",
//                           // paddingRight: "1.3rem",
//                           // marginTop: "0.1rem",
//                         }
//                       }
//                     >
//                       <Grid item xs={8}>
//                         <Grid container direction="row" justifyContent="center">
//                           <TableContainer>
//                             <Table
//                               sx={{ width: "100%" }}
//                               aria-label="customized table"
//                             >
//                               <TableHead>
//                                 <TableRow>
//                                   {columnData &&
//                                     columnData.map((item) => (
//                                       <StyledTableCell
//                                         key={item.label}
//                                         align={item.align}
//                                         style={{ width: item.width }}
//                                       >
//                                         {item.label}
//                                       </StyledTableCell>
//                                     ))}
//                                 </TableRow>
//                               </TableHead>
//                             </Table>
//                           </TableContainer>
//                         </Grid>
//                         <Grid>
//                           {rowsData &&
//                             rowsData.map((row, id) => {
//                               return (
//                                 <Grid
//                                   container
//                                   direction="row"
//                                   justifyContent="center"
//                                   style={{
//                                     borderBottom: ` 1px solid ${themes.bgColor.color2}`,
//                                   }}
//                                 >
//                                   <Grid
//                                     item
//                                     style={{
//                                       width: "15%",
//                                       borderRadius: "0px",
//                                     }}
//                                   >
//                                     <GridPaper3>
//                                       {row.date ? (
//                                         <input
//                                           type="date"
//                                           style={{
//                                             border: "none",
//                                             fontSize: "1.2rem",
//                                             outline: "none",
//                                           }}
//                                           id={"MainDate_" + id}
//                                           value={row.date}
//                                         />
//                                       ) : (
//                                         <FormControl sx={{ width: 145 }}>
//                                           <input
//                                             type="date"
//                                             style={{
//                                               border: "none",
//                                               fontSize: "1.2rem",
//                                               outline: "none",
//                                             }}
//                                             id={"MainDate_" + id}
//                                           />
//                                         </FormControl>
//                                       )}
//                                     </GridPaper3>
//                                   </Grid>
//                                   <Grid
//                                     item
//                                     style={{
//                                       width: "30%",
//                                       borderRadius: "0px",
//                                     }}
//                                     container
//                                     direction="row"
//                                   >
//                                     <Grid item style={{ width: "45%" }}>
//                                       <GridPaper3>
//                                         {row.fromtime ? (
//                                           <input
//                                             type="time"
//                                             id={"MainFromTime_" + id}
//                                             style={{
//                                               border: "none",
//                                               fontSize: "1.2rem",
//                                               outline: "none",
//                                             }}
//                                             value={row.fromtime}
//                                           ></input>
//                                         ) : (
//                                           <FormControl
//                                             variant="standard"
//                                             sx={{ width: 100 }}
//                                           >
//                                             <input
//                                               type="time"
//                                               id={"MainFromTime_" + id}
//                                               style={{
//                                                 border: "none",
//                                                 fontSize: "1.2rem",
//                                                 outline: "none",
//                                               }}
//                                             ></input>
//                                           </FormControl>
//                                         )}
//                                       </GridPaper3>
//                                     </Grid>
//                                     <Grid item style={{ width: "10%" }}>
//                                       <GridPaper3>
//                                         <Typography
//                                           sx={{ width: 10, padding: "6px 0px" }}
//                                         >
//                                           -
//                                         </Typography>
//                                       </GridPaper3>
//                                     </Grid>
//                                     <Grid item style={{ width: "45%" }}>
//                                       <GridPaper3>
//                                         {row.totime ? (
//                                           <input
//                                             type="time"
//                                             id={"MainToTime_" + id}
//                                             style={{
//                                               border: "none",
//                                               fontSize: "1.2rem",
//                                               outline: "none",
//                                             }}
//                                             value={row.totime}
//                                           ></input>
//                                         ) : (
//                                           <FormControl
//                                             variant="standard"
//                                             sx={{ width: 100 }}
//                                           >
//                                             <input
//                                               type="time"
//                                               id={"MainToTime_" + id}
//                                               style={{
//                                                 border: "none",
//                                                 fontSize: "1.2rem",
//                                                 outline: "none",
//                                               }}
//                                             ></input>
//                                           </FormControl>
//                                         )}
//                                       </GridPaper3>
//                                     </Grid>
//                                   </Grid>
//                                   <Grid
//                                     item
//                                     style={{
//                                       width: "15%",
//                                       borderRadius: "0px",
//                                     }}
//                                   >
//                                     <GridPaper3
//                                     // onClick={() => handleDuration(fromTime, toTime)}
//                                     >
//                                       {row.duration}
//                                     </GridPaper3>
//                                   </Grid>
//                                   <Grid
//                                     item
//                                     style={{
//                                       width: "20%",
//                                       borderRadius: "0px",
//                                     }}
//                                   >
//                                     <GridPaper3>{row.branch}</GridPaper3>
//                                   </Grid>
//                                   <Grid
//                                     item
//                                     style={{
//                                       width: "20%",
//                                       borderRadius: "0px",
//                                     }}
//                                   >
//                                     <GridPaper3>
//                                       <InfoIcon
//                                         style={{ cursor: "pointer" }}
//                                         onClick={(e) => {
//                                           handleInfo(plan, row.branch, id);
//                                         }}
//                                       />
//                                     </GridPaper3>
//                                   </Grid>
//                                 </Grid>
//                               );
//                             })}
//                         </Grid>
//                       </Grid>

//                       <Grid item xs={4} container direction="column">
//                         <Grid>
//                           <GridPaper2>Calender</GridPaper2>
//                           <Grid>
//                             <Paper>
//                               <Calender />
//                             </Paper>
//                           </Grid>
//                         </Grid>
//                         <Grid sx={{ marginTop: "1rem" }}>
//                           <GridPaper2>DayWise View</GridPaper2>
//                         </Grid>
//                       </Grid>
//                     </Grid>
//                   </TabPan>
//                   <TabPan value="4">
//                     <Scheduled audit_id={plan} />
//                   </TabPan>
//                   <TabPan value="5">
//                     <Inprogress audit_id={plan} />
//                   </TabPan>
//                   <TabPan value="6">
//                     <Completed audit_id={plan} />
//                   </TabPan>
//                 </TabContext>
//               </Box>
//             </TabPan>
//             <TabPan value="2">
//               <Box
//                 sx={{ width: "100%", typography: "body1", padding: "0px 1rem" }}
//               >
//                 <TabContext value={value2}>
//                   <Box sx={{ border: "none", innerHeight: 300 }}>
//                     <TabList
//                       onChange={handleChange2}
//                       aria-label="lab API tabs example"
//                     >
//                       <TabHeading label="Schedule" value="3" />
//                       <TabHeading label="Scheduled" value="4" />
//                       <TabHeading label="Inprogress" value="5" />
//                       <TabHeading label="Complete" value="6" />
//                     </TabList>
//                   </Box>
//                   <TabPan value="3">
//                     <Grid item xs={12}>
//                       <GridPaper>
//                         <Grid
//                           style={{
//                             width: "50%",
//                             display: "flex",
//                             alignItems: "center",
//                             justifyContent: "right",
//                             paddingRight: "10rem",
//                             color: "#000000",
//                             fontSize: "1.5rem",
//                             fontFamily: "Times New Roman",
//                           }}
//                         >
//                           Audit schedule -
//                           <FormControl
//                             sx={{
//                               width: 140,
//                               paddingLeft: "1rem",
//                             }}
//                             size="small"
//                           >
//                             <LocalizationProvider dateAdapter={AdapterDateFns}>
//                               <DatePicker
//                                 slotProps={{
//                                   textField: {
//                                     InputProps: {
//                                       disableUnderline: true,
//                                     },

//                                     variant: "standard",
//                                     sx: {
//                                       "& .MuiInputBase-input": {
//                                         font: "unset !important",
//                                         fontSize: "1.5rem !important",
//                                         paddingTop: "0.5rem",
//                                         color: "#000000",
//                                       },
//                                     },
//                                   },
//                                   layout: {
//                                     sx: {
//                                       [`.${pickersLayoutClasses.toolbar}`]: {
//                                         "& .MuiPickersLayout-toolbar": {
//                                           fontSize: "1.2rem !important",
//                                         },
//                                       },
//                                       [`.${pickersLayoutClasses.contentWrapper}`]:
//                                         {
//                                           "& .MuiPickersYear-yearButton ": {
//                                             fontSize: "1.2rem !important",
//                                           },
//                                         },
//                                     },
//                                   },
//                                 }}
//                                 inputFormat="yyyy"
//                                 views={["year"]}
//                                 minDate={new Date("2018-01-01")}
//                                 maxDate={new Date("2033-01-01")}
//                                 value={year}
//                                 onChange={handleChangeYear}
//                               />
//                             </LocalizationProvider>
//                           </FormControl>
//                         </Grid>
//                         <Grid
//                           style={{
//                             width: "20%",
//                             display: "flex",
//                             alignItems: "center",
//                             justifyContent: "right",
//                           }}
//                         >
//                           <FormControl
//                             variant="standard"
//                             size="small"
//                             sx={{ width: 140 }}
//                           >
//                             <Select
//                               labelId="demo-simple-select-label"
//                               id="demo-simple-select 2"
//                               value={plan}
//                               onChange={(e) => {
//                                 handleChangeMonth(e.target.value);
//                               }}
//                               disableUnderline
//                               sx={{
//                                 "& .MuiSvgIcon-root": {
//                                   color: "#000000",
//                                 },
//                                 fontSize: "1.5rem",
//                                 fontFamily: "Times New Roman",
//                                 color: "#000000",
//                               }}
//                               MenuProps={{
//                                 disableScrollLock: true,
//                               }}
//                             >
//                               {makeItem.map((id, key) => {
//                                 return (
//                                   <MenuItem
//                                     sx={{
//                                       fontSize: "1.3rem",
//                                       fontFamily: "Times New Roman",
//                                     }}
//                                     key={key}
//                                     value={id.plant}
//                                   >
//                                     {makeItem[1].plan}
//                                   </MenuItem>
//                                 );
//                               })}
//                             </Select>
//                           </FormControl>
//                         </Grid>
//                       </GridPaper>
//                     </Grid>

//                     <Grid
//                       item
//                       container
//                       direction="row"
//                       justifyContent="center"
//                       spacing={1}
//                       style={
//                         {
//                           // paddingLeft: "1.3rem",
//                           // paddingRight: "1.3rem",
//                           // marginTop: "0.1rem",
//                         }
//                       }
//                     >
//                       <Grid item xs={8}>
//                         <Grid container direction="row" justifyContent="center">
//                           <TableContainer>
//                             <Table
//                               sx={{ width: "100%" }}
//                               aria-label="customized table"
//                             >
//                               <TableHead>
//                                 <TableRow>
//                                   {columnData &&
//                                     columnData.map((item) => (
//                                       <StyledTableCell
//                                         key={item.label}
//                                         align={item.align}
//                                         style={{ width: item.width }}
//                                       >
//                                         {item.label}
//                                       </StyledTableCell>
//                                     ))}
//                                 </TableRow>
//                               </TableHead>
//                             </Table>
//                           </TableContainer>
//                         </Grid>
//                         <Grid>
//                           {rowsData &&
//                             rowsData.map((row, id) => {
//                               return (
//                                 <Grid
//                                   container
//                                   direction="row"
//                                   justifyContent="center"
//                                   style={{
//                                     borderBottom: ` 1px solid ${themes.bgColor.color2}`,
//                                   }}
//                                 >
//                                   <Grid
//                                     item
//                                     style={{
//                                       width: "15%",
//                                       borderRadius: "0px",
//                                     }}
//                                   >
//                                     <GridPaper3>
//                                       {row.date ? (
//                                         <input
//                                           type="date"
//                                           style={{
//                                             border: "none",
//                                             fontSize: "1.2rem",
//                                             outline: "none",
//                                           }}
//                                           id={"MainDate_" + id}
//                                           value={row.date}
//                                         />
//                                       ) : (
//                                         <FormControl sx={{ width: 145 }}>
//                                           <input
//                                             type="date"
//                                             style={{
//                                               border: "none",
//                                               fontSize: "1.2rem",
//                                               outline: "none",
//                                             }}
//                                             id={"MainDate_" + id}
//                                           />
//                                         </FormControl>
//                                       )}
//                                     </GridPaper3>
//                                   </Grid>
//                                   <Grid
//                                     item
//                                     style={{
//                                       width: "30%",
//                                       borderRadius: "0px",
//                                     }}
//                                     container
//                                     direction="row"
//                                   >
//                                     <Grid item style={{ width: "45%" }}>
//                                       <GridPaper3>
//                                         {row.fromtime ? (
//                                           <input
//                                             type="time"
//                                             id={"MainFromTime_" + id}
//                                             style={{
//                                               border: "none",
//                                               fontSize: "1.2rem",
//                                               outline: "none",
//                                             }}
//                                             value={row.fromtime}
//                                           ></input>
//                                         ) : (
//                                           <FormControl
//                                             variant="standard"
//                                             sx={{ width: 100 }}
//                                           >
//                                             <input
//                                               type="time"
//                                               id={"MainFromTime_" + id}
//                                               style={{
//                                                 border: "none",
//                                                 fontSize: "1.2rem",
//                                                 outline: "none",
//                                               }}
//                                             ></input>
//                                           </FormControl>
//                                         )}
//                                       </GridPaper3>
//                                     </Grid>
//                                     <Grid item style={{ width: "10%" }}>
//                                       <GridPaper3>
//                                         <Typography
//                                           sx={{ width: 10, padding: "6px 0px" }}
//                                         >
//                                           -
//                                         </Typography>
//                                       </GridPaper3>
//                                     </Grid>
//                                     <Grid item style={{ width: "45%" }}>
//                                       <GridPaper3>
//                                         {row.totime ? (
//                                           <input
//                                             type="time"
//                                             id={"MainToTime_" + id}
//                                             style={{
//                                               border: "none",
//                                               fontSize: "1.2rem",
//                                               outline: "none",
//                                             }}
//                                             value={row.totime}
//                                           ></input>
//                                         ) : (
//                                           <FormControl
//                                             variant="standard"
//                                             sx={{ width: 100 }}
//                                           >
//                                             <input
//                                               type="time"
//                                               id={"MainToTime_" + id}
//                                               style={{
//                                                 border: "none",
//                                                 fontSize: "1.2rem",
//                                                 outline: "none",
//                                               }}
//                                             ></input>
//                                           </FormControl>
//                                         )}
//                                       </GridPaper3>
//                                     </Grid>
//                                   </Grid>
//                                   <Grid
//                                     item
//                                     style={{
//                                       width: "15%",
//                                       borderRadius: "0px",
//                                     }}
//                                   >
//                                     <GridPaper3
//                                     // onClick={() => handleDuration(fromTime, toTime)}
//                                     >
//                                       {row.duration}
//                                     </GridPaper3>
//                                   </Grid>
//                                   <Grid
//                                     item
//                                     style={{
//                                       width: "20%",
//                                       borderRadius: "0px",
//                                     }}
//                                   >
//                                     <GridPaper3>{row.branch}</GridPaper3>
//                                   </Grid>
//                                   <Grid
//                                     item
//                                     style={{
//                                       width: "20%",
//                                       borderRadius: "0px",
//                                     }}
//                                   >
//                                     <GridPaper3>
//                                       <InfoIcon
//                                         style={{ cursor: "pointer" }}
//                                         onClick={(e) => {
//                                           handleInfo(plan, row.branch, id);
//                                         }}
//                                       />
//                                     </GridPaper3>
//                                   </Grid>
//                                 </Grid>
//                               );
//                             })}
//                         </Grid>
//                       </Grid>

//                       <Grid item xs={4} container direction="column">
//                         <Grid>
//                           <GridPaper2>Calender</GridPaper2>
//                           <Grid>
//                             <Paper>
//                               <Calender />
//                             </Paper>
//                           </Grid>
//                         </Grid>
//                         <Grid sx={{ marginTop: "1rem" }}>
//                           <GridPaper2>DayWise View</GridPaper2>
//                         </Grid>
//                       </Grid>
//                     </Grid>
//                   </TabPan>
//                   <TabPan value="4">
//                     <Scheduled audit_id={plan} />
//                   </TabPan>
//                   <TabPan value="5">
//                     <Inprogress audit_id={plan} />
//                   </TabPan>
//                   <TabPan value="6">
//                     <Completed audit_id={plan} />
//                   </TabPan>
//                 </TabContext>
//               </Box>
//             </TabPan>
//           </TabContext>
//         </Box>

//         <Modal
//           open={modalOpen}
//           aria-labelledby="modal-modal-title"
//           aria-describedby="modal-modal-description"
//           sx={{
//             "& .MuiModal-backdrop": {
//               backgroundColor: "#FFFFFF",
//             },
//           }}
//         >
//           <Box sx={style}>
//             <Table
//               component={Paper}
//               sx={{ width: "100%", marginTop: "2rem" }}
//               aria-label="customized table"
//             >
//               <TableHead
//                 style={{
//                   backgroundColor: "#BBD2EC",
//                   fontSize: "1.5rem",
//                   fontFamily: "Times New Roman",
//                 }}
//               >
//                 <TableRow style={{}}>
//                   <TableCell
//                     style={{
//                       textAlign: "center",
//                       fontSize: "1.5rem",
//                       fontFamily: "Times New Roman",
//                       color: "#000000",
//                       fontWeight: 600,
//                     }}
//                   >
//                     Time
//                   </TableCell>
//                   <TableCell
//                     style={{
//                       textAlign: "center",
//                       fontSize: "1.5rem",
//                       fontFamily: "Times New Roman",
//                       color: "#000000",
//                       fontWeight: 600,
//                     }}
//                   >
//                     Duration
//                   </TableCell>
//                   <TableCell
//                     style={{
//                       textAlign: "left",
//                       fontSize: "1.5rem",
//                       fontFamily: "Times New Roman",
//                       color: "#000000",
//                       fontWeight: 600,
//                     }}
//                   >
//                     Department
//                   </TableCell>
//                   <TableCell
//                     style={{
//                       textAlign: "center",
//                       fontSize: "1.5rem",
//                       fontFamily: "Times New Roman",
//                       color: "#000000",
//                       fontWeight: 600,
//                     }}
//                   >
//                     Auditee
//                   </TableCell>
//                   <TableCell
//                     style={{
//                       textAlign: "center",
//                       fontSize: "1.5rem",
//                       fontFamily: "Times New Roman",
//                       color: "#000000",
//                       fontWeight: 600,
//                     }}
//                   >
//                     Auditor
//                   </TableCell>
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {modalData &&
//                   modalData.map((subrow, id1) => {
//                     // alert(id1);
//                     return (
//                       <TableRow>
//                         <TableCell
//                           style={{
//                             width: "30%",
//                             textAlign: "center",
//                           }}
//                         >
//                           {subrow.from_time ? (
//                             <input
//                               type="time"
//                               id={"SubFromTime_" + id1}
//                               style={{
//                                 border: "none",
//                                 fontSize: "1.2rem",
//                                 outline: "none",
//                               }}
//                               value={subrow.from_time}
//                             ></input>
//                           ) : (
//                             <input
//                               type="time"
//                               id={"SubFromTime_" + id1}
//                               style={{
//                                 border: "none",
//                                 fontSize: "1.2rem",
//                                 outline: "none",
//                               }}
//                             ></input>
//                           )}{" "}
//                           -
//                           {subrow.to_time ? (
//                             <input
//                               type="time"
//                               id={"SubToTime_" + id1}
//                               style={{
//                                 border: "none",
//                                 fontSize: "1.2rem",
//                                 outline: "none",
//                               }}
//                               value={subrow.to_time}
//                             ></input>
//                           ) : (
//                             <input
//                               type="time"
//                               id={"SubToTime_" + id1}
//                               style={{
//                                 border: "none",
//                                 fontSize: "1.2rem",
//                                 outline: "none",
//                               }}
//                             ></input>
//                           )}
//                         </TableCell>
//                         <TableCell>
//                           {subrow.duration ? (
//                             <input
//                               type="text"
//                               id={"Subdur_" + id1}
//                               style={{
//                                 border: "none",
//                                 fontSize: "1.2rem",
//                                 outline: "none",
//                                 width: "100%",
//                                 textAlign: "center",
//                               }}
//                               disabled={true}
//                               value={subrow.duration}
//                             ></input>
//                           ) : (
//                             <input
//                               type="text"
//                               id={"Subdur_" + id1}
//                               style={{
//                                 border: "none",
//                                 fontSize: "1.2rem",
//                                 outline: "none",
//                               }}
//                               disabled={true}
//                             ></input>
//                           )}
//                         </TableCell>
//                         <TableCell>
//                           <input
//                             type="text"
//                             id={"SubDept_" + id1}
//                             style={{
//                               border: "none",
//                               fontSize: "1.2rem",
//                               width: "100%",
//                               textAlign: "left",
//                               paddingLeft: "1rem",
//                             }}
//                             disabled={true}
//                             value={subrow.dept}
//                           ></input>
//                         </TableCell>
//                         <TableCell>
//                           {subrow.auditee ? (
//                             <input
//                               type="text"
//                               list="ApproverList"
//                               id={"SubAuditee_" + id1}
//                               style={{
//                                 border: "none",
//                                 fontSize: "1.2rem",
//                                 borderBottom: "solid 1px",
//                                 outline: "none",
//                               }}
//                               value={subrow.auditee}
//                             />
//                           ) : (
//                             <input
//                               type="text"
//                               list="ApproverList"
//                               id={"SubAuditee_" + id1}
//                               style={{
//                                 border: "none",
//                                 fontSize: "1.2rem",
//                                 borderBottom: "solid 1px",
//                                 outline: "none",
//                               }}
//                             />
//                           )}
//                         </TableCell>
//                         <TableCell>
//                           {subrow.auditor ? (
//                             <input
//                               type="text"
//                               list="ApproverList"
//                               id={"SubAuditor_" + id1}
//                               style={{
//                                 border: "none",
//                                 fontSize: "1.2rem",
//                                 borderBottom: "solid 1px",
//                                 outline: "none",
//                               }}
//                               value={subrow.auditor}
//                             ></input>
//                           ) : (
//                             <input
//                               type="text"
//                               list="ApproverList"
//                               id={"SubAuditor_" + id1}
//                               style={{
//                                 border: "none",
//                                 fontSize: "1.2rem",
//                                 borderBottom: "solid 1px",
//                                 outline: "none",
//                               }}
//                             ></input>
//                           )}
//                         </TableCell>
//                       </TableRow>
//                     );
//                   })}
//               </TableBody>
//             </Table>
//             <Grid
//               sx={{
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//               }}
//             >
//               <Button
//                 sx={{
//                   marginTop: "2rem",
//                   color: "#FFFFFF",
//                   height: 50,
//                   width: "10%",
//                   textAlign: "center",
//                   backgroundColor: `${themes.bgColor.main}`,

//                   "&:hover": {
//                     backgroundColor: `${themes.bgColor.hover}`,
//                   },
//                 }}
//                 onClick={() => {
//                   handleSubmit(modalData.length);
//                 }}
//               >
//                 Submit
//               </Button>
//             </Grid>

//             <IconButton size="large" onClick={handleClose}>
//               <CloseIcon fontSize="small" sx={styleIcon} />
//             </IconButton>
//           </Box>
//         </Modal>
//       </div>
//     </React.Fragment>
//   );
// };

// export default Auditor;
