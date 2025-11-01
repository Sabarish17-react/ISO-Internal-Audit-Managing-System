// import React, { useState, useEffect } from "react";
// import AuditNavBar from "../Containers/AuditNavBar";
// import {
//   GridPaper,
//   GridPaper2,
//   GridPaper3,
//   StyledTableCell,
//   StyledTableRow,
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

// import Select from "@mui/material/Select";
// import Calendar from "react-calendar";
// import "react-calendar/dist/Calendar.css";
// import { parse } from "date-fns";

// const columnData = [
//   { label: "Date", align: "center", width: "12.5%" },
//   { label: "Time", align: "center", width: "16.5%" },
//   { label: "Duration", align: "center", width: "8%" },
//   { label: "Branch", align: "center", width: "12.5%" },
//   { label: "Department", align: "center", width: "12.5%" },
//   { label: "Auditee", align: "center", width: "12.5%" },
//   { label: "Auditor", align: "center", width: "12.5%" },
//   { label: "Submit", align: "center", width: "12.5" },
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

//   const handleChangeMonth = (plan) => {
//     setPlan(plan);
//     console.log(plan);
//     var date = new Date(year);
//     console.log(date.getFullYear());

//     let userObj = {
//       json_type: " get audit branch",
//       year: date.getFullYear(),
//       audit_id: plan,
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
//           data: item.data,
//         }));

//         setRowsData(TableRowData);

//         console.log(TableRowData);
//       });
//   };

//   const handleShowTable = (e, branch) => {
//     document.getElementById("RowIDValue" + e).style.display = "block";
//     alert(branch);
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
//         console.log(data);
//         setEnggName(data);
//       });
//     // handleSearch();
//     // handleSoftSearch();
//   }, []);

//   const handleSubmit = (id, branch, dept) => {
//     let userObj = {
//       json_type: "  audit branch",
//       audit_id: plan,
//       date: date,
//       from_time: fromTime,
//       to_time: toTime,
//       duration: "2",
//       branch: branch,
//       upd_on: years + "-" + months + "-" + days,
//       emp_name: "logu",
//       emp_no: "2846",
//       data: [
//         {
//           dept: "Service",
//           dept_fr_time: addfromTime,
//           dept_to_time: addtoTime,
//           dept_dur: "2",
//           audite_name: selectedAuditeeOptions.m_n.split("-")[0].trim(),
//           audite_no: selectedAuditeeOptions.m_n.split("-")[1].trim(),
//           auditor_name: selectedAuditorOptions.m_n.split("-")[0].trim(),
//           auditor_no: selectedAuditorOptions.m_n.split("-")[1].trim(),
//         },
//       ],
//     };
//     console.log(userObj);
//     axios
//       .post(
//         " http://13.234.151.97:8080/InHouseAPI.svc/schdule__audit",
//         JSON.stringify(userObj),
//         {
//           headers: { "Content-Type": "application/x-www-form-urlencoded" },
//         }
//       )
//       .then((response) => {
//         console.log(response.data);
//         if (JSON.parse(response.data).json_sts === "1") {
//         } else if (JSON.parse(response.data).json_sts === "2") {
//           alert(JSON.parse(response.data).error_msg);
//           setRowsData([]);
//         }
//       });
//     let userStr = JSON.stringify(userObj);
//     console.log(userStr);
//   };

//   return (
//     <React.Fragment>
//       <div>
//         <AuditNavBar />
//         <Grid
//           item
//           xs={12}
//           style={{
//             marginLeft: "1.3rem",
//             marginRight: "1.3rem",
//             marginTop: "1rem",
//           }}
//         >
//           <GridPaper>
//             <Grid
//               style={{
//                 width: "60%",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "right",
//                 paddingRight: "10rem",
//               }}
//             >
//               Audit schedule -
//               <FormControl
//                 sx={{
//                   width: 140,
//                   paddingLeft: "1rem",
//                 }}
//                 size="small"
//               >
//                 <LocalizationProvider dateAdapter={AdapterDateFns}>
//                   <DatePicker
//                     slotProps={{
//                       textField: {
//                         InputProps: {
//                           disableUnderline: true,
//                         },

//                         variant: "standard",
//                         sx: {
//                           "& .MuiInputBase-input": {
//                             font: "unset !important",
//                             fontSize: "1.7rem !important",
//                             paddingTop: "0.5rem",
//                             color: "#FFFFFF",
//                           },
//                         },
//                       },
//                       layout: {
//                         sx: {
//                           [`.${pickersLayoutClasses.toolbar}`]: {
//                             "& .MuiPickersLayout-toolbar": {
//                               fontSize: "1.2rem !important",
//                             },
//                           },
//                           [`.${pickersLayoutClasses.contentWrapper}`]: {
//                             "& .MuiPickersYear-yearButton ": {
//                               fontSize: "1.2rem !important",
//                             },
//                           },
//                         },
//                       },
//                     }}
//                     inputFormat="yyyy"
//                     views={["year"]}
//                     minDate={new Date("2018-01-01")}
//                     maxDate={new Date("2033-01-01")}
//                     value={year}
//                     onChange={handleChangeYear}
//                   />
//                 </LocalizationProvider>
//               </FormControl>
//             </Grid>
//             <Grid
//               style={{
//                 width: "25%",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "right",
//               }}
//             >
//               <FormControl variant="standard" size="small" sx={{ width: 180 }}>
//                 <Select
//                   labelId="demo-simple-select-label"
//                   id="demo-simple-select 2"
//                   value={plan}
//                   onChange={(e) => {
//                     handleChangeMonth(e.target.value);
//                   }}
//                   disableUnderline
//                   sx={{
//                     "& .MuiSvgIcon-root": {
//                       color: "#FFFFFF",
//                     },
//                     fontSize: "1.7rem",
//                     fontFamily: "Times New Roman",
//                     color: "#FFFFFF",
//                   }}
//                   MenuProps={{
//                     disableScrollLock: true,
//                   }}
//                 >
//                   {makeItem.map((id, key) => {
//                     return (
//                       <MenuItem
//                         sx={{
//                           fontSize: "1.3rem",
//                           fontFamily: "Times New Roman",
//                         }}
//                         key={key}
//                         value={id.plant}
//                       >
//                         {id.plan}
//                       </MenuItem>
//                     );
//                   })}
//                 </Select>
//               </FormControl>
//             </Grid>
//           </GridPaper>
//         </Grid>

//         <Grid
//           item
//           container
//           direction="row"
//           justifyContent="center"
//           spacing={1}
//           style={{
//             paddingLeft: "1.3rem",
//             paddingRight: "1.3rem",
//             marginTop: "2rem",
//           }}
//         >
//           <Grid item xs={8}>
//             <Grid container direction="row" justifyContent="center">
//               <TableContainer>
//                 <Table sx={{ width: "100%" }} aria-label="customized table">
//                   <TableHead>
//                     <TableRow>
//                       {columnData &&
//                         columnData.map((item) => (
//                           <StyledTableCell
//                             key={item.label}
//                             align={item.align}
//                             style={{ width: item.width }}
//                           >
//                             {item.label}
//                           </StyledTableCell>
//                         ))}
//                     </TableRow>
//                   </TableHead>
//                 </Table>
//               </TableContainer>
//             </Grid>
//             <Grid>
//               {rowsData &&
//                 rowsData.map((row, id) => {
//                   return (
//                     <Grid
//                       container
//                       direction="row"
//                       justifyContent="center"
//                       style={{
//                         borderBottom: ` 1px solid ${themes.bgColor.color2}`,
//                       }}
//                     >
//                       <Grid
//                         item
//                         style={{ width: "12.5%", borderRadius: "0px" }}
//                       >
//                         <GridPaper3>
//                           {row.date ? (
//                             <TextField
//                               variant="standard"
//                               InputProps={{
//                                 disableUnderline: "true",
//                                 sx: {
//                                   fontSize: "1.4rem",
//                                   fontFamily: "Times New Roman",
//                                   width: 145,
//                                 },
//                               }}
//                               value={row.date}
//                             />
//                           ) : (
//                             <FormControl sx={{ width: 145 }}>
//                               <LocalizationProvider dateAdapter={AdapterDayjs}>
//                                 <DatePicker
//                                   slotProps={{
//                                     textField: {
//                                       variant: "standard",
//                                       InputProps: {
//                                         disableUnderline: true,
//                                       },
//                                       sx: {
//                                         "& .MuiInputBase-input": {
//                                           font: "unset !important",
//                                           fontSize: "1.2rem !important",
//                                         },
//                                       },
//                                     },
//                                     layout: {
//                                       sx: {
//                                         [`.${pickersLayoutClasses.toolbar}`]: {
//                                           "& .MuiPickersLayout-toolbar": {
//                                             fontSize: "1.2rem !important",
//                                           },
//                                         },
//                                         [`.${pickersLayoutClasses.contentWrapper}`]:
//                                           {
//                                             "& .MuiPickersYear-yearButton ": {
//                                               fontSize: "1.2rem !important ",
//                                             },
//                                             "& .MuiDayCalendar-weekDayLabel": {
//                                               fontSize: "1.2rem !important ",
//                                             },
//                                             "& .MuiPickersDay-root": {
//                                               fontSize: "1.2rem !important",
//                                             },
//                                             "& .MuiPickersDay-root:not(.Mui-selected)":
//                                               {
//                                                 fontSize: "1.2rem !important",
//                                               },
//                                             "& .MuiPickersCalendarHeader-label":
//                                               {
//                                                 fontSize: "1.2rem !important",
//                                               },

//                                             "& .MuiPickersDay-root.Mui-selected ":
//                                               {
//                                                 fontSize: "1.2rem !important",
//                                               },
//                                           },
//                                       },
//                                     },
//                                   }}
//                                   value={row.date}
//                                   onChange={(date) =>
//                                     handleDateChange(date, id)
//                                   }
//                                   renderInput={(params) => (
//                                     <TextField
//                                       {...params}
//                                       id={"MainDate" + id}
//                                     />
//                                   )}
//                                 />
//                               </LocalizationProvider>
//                             </FormControl>
//                           )}
//                         </GridPaper3>
//                       </Grid>
//                       <Grid
//                         item
//                         style={{ width: "16.5%", borderRadius: "0px" }}
//                         container
//                         direction="row"
//                       >
//                         <Grid item style={{ width: "45%" }}>
//                           <GridPaper3>
//                             {row.fromtime ? (
//                               <span
//                                 variant="standard"
//                                 InputProps={{
//                                   disableUnderline: "true",
//                                   sx: {
//                                     fontSize: "1.4rem",
//                                     fontFamily: "Times New Roman",
//                                     width: 145,
//                                   },
//                                 }}
//                               >
//                                 {row.fromtime}
//                               </span>
//                             ) : (
//                               <FormControl
//                                 variant="standard"
//                                 sx={{ width: 100 }}
//                               >
//                                 <LocalizationProvider
//                                   dateAdapter={AdapterDayjs}
//                                 >
//                                   <DemoItem>
//                                     <MobileTimePicker
//                                       ampm="true"
//                                       slotProps={{
//                                         textField: {
//                                           variant: "standard",
//                                           InputProps: {
//                                             disableUnderline: true,
//                                           },
//                                           sx: {
//                                             "& .MuiInputBase-input": {
//                                               font: "unset !important",
//                                               fontSize: "1.2rem !important",
//                                             },
//                                           },
//                                         },
//                                       }}
//                                       value={row.fromtime}
//                                       onChange={(time) =>
//                                         handleFromTimeChange(time, id)
//                                       }
//                                       renderInput={(params) => (
//                                         <TextField {...params} />
//                                       )}
//                                     />
//                                   </DemoItem>
//                                 </LocalizationProvider>
//                               </FormControl>
//                             )}
//                           </GridPaper3>
//                         </Grid>
//                         <Grid item style={{ width: "10%" }}>
//                           <GridPaper3>
//                             <Typography sx={{ width: 10, padding: "6px 0px" }}>
//                               -
//                             </Typography>
//                           </GridPaper3>
//                         </Grid>
//                         <Grid item style={{ width: "45%" }}>
//                           <GridPaper3>
//                             {row.totime ? (
//                               <span
//                                 variant="standard"
//                                 InputProps={{
//                                   disableUnderline: "true",
//                                   sx: {
//                                     fontSize: "1.4rem",
//                                     fontFamily: "Times New Roman",
//                                     width: 145,
//                                   },
//                                 }}
//                               >
//                                 {row.totime}
//                               </span>
//                             ) : (
//                               <FormControl
//                                 variant="standard"
//                                 sx={{ width: 100 }}
//                               >
//                                 <LocalizationProvider
//                                   dateAdapter={AdapterDayjs}
//                                 >
//                                   <DemoItem>
//                                     <MobileTimePicker
//                                       ampm="true"
//                                       slotProps={{
//                                         textField: {
//                                           variant: "standard",
//                                           InputProps: {
//                                             disableUnderline: true,
//                                           },
//                                           sx: {
//                                             "& .MuiInputBase-input": {
//                                               font: "unset !important",
//                                               fontSize: "1.2rem !important",
//                                             },
//                                           },
//                                         },
//                                       }}
//                                       value={row.totime}
//                                       onChange={(time) =>
//                                         handleToTimeChange(time, id)
//                                       }
//                                       renderInput={(params) => (
//                                         <TextField {...params} />
//                                       )}
//                                     />
//                                   </DemoItem>
//                                 </LocalizationProvider>
//                               </FormControl>
//                             )}
//                           </GridPaper3>
//                         </Grid>
//                       </Grid>
//                       <Grid item style={{ width: "8%", borderRadius: "0px" }}>
//                         <GridPaper3
//                         // onClick={() => handleDuration(fromTime, toTime)}
//                         >
//                           {row.duration}
//                         </GridPaper3>
//                       </Grid>
//                       <Grid
//                         item
//                         style={{ width: "12.5%", borderRadius: "0px" }}
//                       >
//                         <GridPaper3>{row.branch}</GridPaper3>
//                       </Grid>
//                       <Grid
//                         item
//                         style={{ width: "12.5%", borderRadius: "0px" }}
//                       >
//                         <GridPaper3></GridPaper3>
//                       </Grid>
//                       <Grid
//                         item
//                         style={{ width: "12.5%", borderRadius: "0px" }}
//                       >
//                         <GridPaper3></GridPaper3>
//                       </Grid>
//                       <Grid
//                         item
//                         style={{ width: "12.5%", borderRadius: "0px" }}
//                       >
//                         <GridPaper3></GridPaper3>
//                       </Grid>
//                       <Grid
//                         item
//                         style={{ width: "12.5%", borderRadius: "0px" }}
//                         container
//                         direction="row"
//                       >
//                         <Grid
//                           item
//                           style={{ width: "30%", borderRadius: "0px" }}
//                         >
//                           <GridPaper3>
//                             <Button
//                               sx={{ fontSize: "3rem" }}
//                               onClick={(e) => handleShowTable(id, row.branch)}
//                             >
//                               +
//                             </Button>
//                           </GridPaper3>
//                         </Grid>
//                         <Grid
//                           item
//                           style={{ width: "30%", borderRadius: "0px" }}
//                         >
//                           <GridPaper3>
//                             <Button
//                               sx={{
//                                 fontSize: "2.5rem",
//                                 fontWeight: "bold",
//                               }}
//                               onClick={(e) => handleHideTable(id)}
//                             >
//                               -
//                             </Button>
//                           </GridPaper3>
//                         </Grid>
//                         <Grid
//                           item
//                           style={{ width: "40%", borderRadius: "0px" }}
//                         >
//                           <GridPaper3>
//                             <Button
//                               id={"Submit_" + id}
//                               onClick={(e) => {
//                                 handleSubmit("Submit_" + id, row.branch);
//                               }}
//                             >
//                               submit
//                             </Button>
//                           </GridPaper3>
//                         </Grid>
//                       </Grid>

//                       <TableContainer
//                         style={{ display: "none" }}
//                         id={"RowIDValue" + id}
//                       >
//                         <Table
//                           sx={{ width: "100%" }}
//                           aria-label="customized table"
//                         >
//                           <TableBody>
//                             {row.data &&
//                               row.data.map((subrow, id) => {
//                                 return (
//                                   <StyledTableRow sx={{ height: 60 }}>
//                                     <StyledTableCell
//                                       sx={{ width: "12%" }}
//                                     ></StyledTableCell>
//                                     <StyledTableCell sx={{ width: "18%" }}>
//                                       <Grid
//                                         item
//                                         style={{
//                                           width: "100%",
//                                         }}
//                                         container
//                                         direction="row"
//                                       >
//                                         <Grid item style={{ width: "45%" }}>
//                                           <GridPaper3>
//                                             {subrow.from_time ? (
//                                               <span
//                                                 variant="standard"
//                                                 InputProps={{
//                                                   disableUnderline: "true",
//                                                   sx: {
//                                                     fontSize: "1.4rem",
//                                                     fontFamily:
//                                                       "Times New Roman",
//                                                     width: 145,
//                                                   },
//                                                 }}
//                                               >
//                                                 {subrow.from_time}
//                                               </span>
//                                             ) : (
//                                               <FormControl
//                                                 variant="standard"
//                                                 sx={{
//                                                   width: 100,
//                                                   padding: "0px 0px",
//                                                 }}
//                                               >
//                                                 <LocalizationProvider
//                                                   dateAdapter={AdapterDayjs}
//                                                 >
//                                                   <DemoItem>
//                                                     <MobileTimePicker
//                                                       slotProps={{
//                                                         textField: {
//                                                           variant: "standard",
//                                                           InputProps: {
//                                                             disableUnderline: true,
//                                                           },
//                                                           sx: {
//                                                             "& .MuiInputBase-input":
//                                                               {
//                                                                 font: "unset !important",
//                                                                 fontSize:
//                                                                   "1.2rem !important",
//                                                               },
//                                                           },
//                                                         },
//                                                       }}
//                                                       value={subrow.addfromTime}
//                                                       id={"Time__" + id}
//                                                       onChange={(e) =>
//                                                         handleAddFromTimeChange(
//                                                           e,
//                                                           "ADDTime_" + id
//                                                         )
//                                                       }
//                                                     />
//                                                   </DemoItem>
//                                                 </LocalizationProvider>
//                                               </FormControl>
//                                             )}
//                                           </GridPaper3>
//                                         </Grid>
//                                         <Grid item style={{ width: "10%" }}>
//                                           <GridPaper3>
//                                             <Typography
//                                               sx={{
//                                                 width: 10,
//                                                 padding: "6px 0px",
//                                               }}
//                                             >
//                                               -
//                                             </Typography>
//                                           </GridPaper3>
//                                         </Grid>
//                                         <Grid item style={{ width: "45%" }}>
//                                           <GridPaper3>
//                                             {subrow.to_time ? (
//                                               <span
//                                                 variant="standard"
//                                                 InputProps={{
//                                                   disableUnderline: "true",
//                                                   sx: {
//                                                     fontSize: "1.4rem",
//                                                     fontFamily:
//                                                       "Times New Roman",
//                                                     width: 145,
//                                                   },
//                                                 }}
//                                               >
//                                                 {subrow.to_time}
//                                               </span>
//                                             ) : (
//                                               <FormControl sx={{ width: 100 }}>
//                                                 <LocalizationProvider
//                                                   dateAdapter={AdapterDayjs}
//                                                 >
//                                                   <DemoItem>
//                                                     <MobileTimePicker
//                                                       slotProps={{
//                                                         textField: {
//                                                           variant: "standard",
//                                                           InputProps: {
//                                                             disableUnderline: true,
//                                                           },
//                                                           sx: {
//                                                             "& .MuiInputBase-input":
//                                                               {
//                                                                 font: "unset !important",
//                                                                 fontSize:
//                                                                   "1.2rem !important",
//                                                               },
//                                                           },
//                                                         },
//                                                       }}
//                                                       value={subrow.addtoTime}
//                                                       id={"Time__" + id}
//                                                       onChange={(e) =>
//                                                         handleAddToTimeChange(
//                                                           e,
//                                                           "ADDTime_" + id
//                                                         )
//                                                       }
//                                                     />
//                                                   </DemoItem>
//                                                 </LocalizationProvider>
//                                               </FormControl>
//                                             )}
//                                           </GridPaper3>
//                                         </Grid>
//                                       </Grid>
//                                     </StyledTableCell>
//                                     <StyledTableCell
//                                       align="center"
//                                       sx={{ width: "8%" }}
//                                     >
//                                       {subrow.duration}
//                                     </StyledTableCell>
//                                     <StyledTableCell
//                                       align="center"
//                                       sx={{ width: "12.5%" }}
//                                     ></StyledTableCell>
//                                     <StyledTableCell
//                                       align="center"
//                                       sx={{ width: "12.5%" }}
//                                     >
//                                       {subrow.dept ? subrow.dept : ""}
//                                     </StyledTableCell>
//                                     <StyledTableCell
//                                       align="center"
//                                       sx={{ width: "20%" }}
//                                     >
//                                       {subrow.auditee ? (
//                                         subrow.auditee
//                                       ) : (
//                                         <Autocomplete
//                                           id="Engg _Name"
//                                           disableClearable
//                                           getOptionLabel={(enggname) =>
//                                             enggname.m_n || ""
//                                           }
//                                           options={enggname}
//                                           ListboxProps={{
//                                             sx: { fontSize: "1rem" },
//                                           }}
//                                           onChange={handleChangeAuditeEngg}
//                                           renderInput={(params) => (
//                                             <TextField
//                                               {...params}
//                                               variant="standard"
//                                               InputLabelProps={{
//                                                 shrink: true,
//                                               }}
//                                               InputProps={{
//                                                 ...params.InputProps,
//                                                 disableUnderline: true,
//                                               }}
//                                             />
//                                           )}
//                                           componentsProps={{
//                                             popper: {
//                                               style: { width: 310 },
//                                             },
//                                           }}
//                                         />
//                                       )}
//                                     </StyledTableCell>
//                                     <StyledTableCell
//                                       align="center"
//                                       sx={{ width: "20%" }}
//                                     >
//                                       {subrow.auditor ? (
//                                         subrow.auditor
//                                       ) : (
//                                         <Autocomplete
//                                           id="Engg _Name"
//                                           disableClearable
//                                           getOptionLabel={(enggname) =>
//                                             enggname.m_n || ""
//                                           }
//                                           options={enggname}
//                                           ListboxProps={{
//                                             sx: { fontSize: "1rem" },
//                                           }}
//                                           onChange={handleChangeAuditorEngg}
//                                           renderInput={(params) => (
//                                             <TextField
//                                               {...params}
//                                               variant="standard"
//                                               InputLabelProps={{
//                                                 shrink: true,
//                                               }}
//                                               InputProps={{
//                                                 ...params.InputProps,
//                                                 disableUnderline: true,
//                                               }}
//                                             />
//                                           )}
//                                           componentsProps={{
//                                             popper: {
//                                               style: { width: 310 },
//                                             },
//                                           }}
//                                         />
//                                       )}
//                                     </StyledTableCell>
//                                     <StyledTableCell
//                                       align="center"
//                                       sx={{ width: "12.5%" }}
//                                     ></StyledTableCell>
//                                   </StyledTableRow>
//                                 );
//                               })}
//                           </TableBody>
//                         </Table>
//                       </TableContainer>
//                     </Grid>
//                   );
//                 })}
//             </Grid>
//           </Grid>

//           <Grid item xs={4} container direction="column">
//             <Grid>
//               <GridPaper2>Calender</GridPaper2>
//               <Grid>
//                 <Paper>
//                   {/* <Calendar onChange={onChange} value={value} /> */}
//                 </Paper>
//               </Grid>
//             </Grid>
//             <Grid sx={{ marginTop: "1rem" }}>
//               <GridPaper2>DayWise View</GridPaper2>
//             </Grid>
//           </Grid>
//         </Grid>
//       </div>
//     </React.Fragment>
//   );
// };

// export default Auditor;
