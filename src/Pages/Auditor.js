import React, { useState, useEffect } from "react";
import AuditNavBar from "../Containers/AuditNavBar";
import {
  GridPaper,
  GridPaper2,
  GridPaper3,
  StyledTableCell,
  StyledTableRow,
  TabHeading,
  TabPan,
} from "../Styles/Styles";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import {
  Table,
  TableBody,
  TableContainer,
  TableRow,
  TableHead,
  FormControl,
  Typography,
  Button,
  Autocomplete,
  TextField,
  TableCell,
  Modal,
  IconButton,
} from "@mui/material";
import {
  DatePicker,
  LocalizationProvider,
  pickersLayoutClasses,
} from "@mui/x-date-pickers";

import { themes } from "../Themes/theme";
import axios from "axios";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import MenuItem from "@mui/material/MenuItem";
import InfoIcon from "@mui/icons-material/Info";
import Select from "@mui/material/Select";

import Box from "@mui/material/Box";
import CloseIcon from "@mui/icons-material/Close";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";

import Scheduled from "./scheduled";
import Inprogress from "./Inprogress";
import Completed from "./Completed ";

import Daywise from "./Daywise";
import dayjs from "dayjs";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

const columnHeaders = [
  { label: "Sun", align: "center" },
  { label: "Mon", align: "center" },
  { label: "Tue", align: "center" },
  { label: "Wed", align: "center" },
  { label: "Thu", align: "center" },
  { label: "Fri", align: "center" },
  { label: "Sat", align: "center" },
];

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "95%",
  height: "90%",
  bgcolor: "background.paper",

  boxShadow: 24,
  p: 4,
};

const styleIcon = {
  top: 3,
  right: 3,
  position: "fixed",
  color: "red",
};
const columnData = [
  { label: "Date", align: "center", width: "15%" },
  { label: "Time", align: "center", width: "30%" },
  { label: "Duration", align: "center", width: "15%" },
  { label: "Branch", align: "center", width: "20%" },
  // { label: "Department", align: "center", width: "12.5%" },
  // { label: "Auditee", align: "center", width: "12.5%" },
  // { label: "Auditor", align: "center", width: "12.5%" },
  { label: "Info", align: "center", width: "20%" },
];

const Auditor = (props) => {
  //alert(props.auditId);

  const [date, setDate] = useState("");
  const [year, setYear] = useState(new Date());
  const [fromTime, setFromTime] = useState("");
  const [toTime, setToTime] = useState("");
  const [addfromTime, setAddFromTime] = useState("");
  const [addtoTime, setAddToTime] = useState("");
  const [plan, setPlan] = useState([]);
  const [makeItem, setMakeItem] = useState([]);
  const [rowsData, setRowsData] = useState([]);
  const [enggname, setEnggName] = useState("");
  const [selectedAuditeeOptions, setSelectedAuditeeOptions] = useState([]);
  const [selectedAuditorOptions, setSelectedAuditorOptions] = useState([]);
  const [childdate, setChildDate] = useState(null);
  const [value, setValue] = React.useState("1");
  const [modalOpen, setOpenModal] = useState(false);
  const [modalData, setModalData] = useState([]);
  const [Gbranch, setGbranch] = useState("");
  const [GrowID, setGrowID] = useState("");
  const [dayCalender, setDaycalender] = useState([]);
  const [month, setMonth] = useState("");
  const [daytabledata, setDaytabledata] = useState([]);
  const [showTable, setShowTable] = useState(false);
  const [auidtnum, setAuditNum] = useState("");
  // const [disable, setDisable] = useState(false);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const today = new Date();
  const days = today.getDate();
  const months = today.getMonth() + 1;
  const years = today.getFullYear();
  // alert(years + "-" + months + "-" + days);

  const handleChangeYear = (abc) => {
    // setDisable(true);
    setPlan("");
    setDaytabledata([]);
    setRowsData([]);
    setMakeItem([]);
    setDaycalender([]);

    var date = new Date(abc);
    console.log(date.getFullYear());
    setYear(abc);

    let userObj = {
      json_type: "get plan",
      year: date.getFullYear(),
    };
    console.log(userObj);
    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
        JSON.stringify(userObj),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);
        if (JSON.parse(response.data).json_sts == "1") {
          if (JSON.parse(response.data).data.length != 0) {
            let monthItem = JSON.parse(response.data).data.map((item) => ({
              plan: item.plan_1,
              plant: item.plant_1_id,
            }));
            // alert(sessionStorage.getItem("auditlevel"));
            if (props.auditId == "1") {
              handleChangeMonth(
                JSON.parse(response.data).data[0].plant_1_id,
                JSON.parse(response.data).data[0].plan_1,
                abc
              );
              setAuditNum(JSON.parse(response.data).data[0].plant_1_id);
            } else if (props.auditId == "2") {
              handleChangeMonth(
                JSON.parse(response.data).data[1].plant_1_id,
                JSON.parse(response.data).data[1].plan_1,
                abc
              );
            }
            setMakeItem(monthItem);
            console.log(monthItem);
          } else {
            alert("Plan Not Available.!");
          }
        } else {
          alert(JSON.parse(response.data).error_msg);
        }
      });
    let userStr = JSON.stringify(userObj);
    console.log(userStr);
  };

  const handleDateChange = (id) => {
    // alert(id);
    document.getElementById(id);
    const dates = new Date(id);
    const day = dates.getDate();
    const month = dates.getMonth() + 1;
    const year = dates.getFullYear();
    setDate(year + "-" + month + "-" + day);
    console.log(year + "-" + month + "-" + day);
    // setDate(id);
    // console.log(id);
  };

  const handleFromTimeChange = (time, id) => {
    document.getElementById(id);

    var ampm = time.$H >= 12 ? "PM" : "AM";
    console.log(time.$H + ":" + time.$m + " " + ampm);
    // time = time % 12;
    // time = time ? time : 12; // Handle midnight as 12

    // Print the AMPM value
    console.log("AMPM value: " + ampm);

    setFromTime(time.$H + ":" + time.$m + " " + ampm);
  };
  const handleToTimeChange = (time, id) => {
    document.getElementById(id);
    var ampm = time.$H >= 12 ? "PM" : "AM";
    console.log(time.$H + ":" + time.$m + " " + ampm);

    console.log("AMPM value: " + ampm);
    setToTime(time.$H + ":" + time.$m + " " + ampm);
  };
  const handleAddFromTimeChange = (time, id) => {
    document.getElementById(id);
    var ampm = time.$H >= 12 ? "PM" : "AM";
    console.log(time.$H + ":" + time.$m + " " + ampm);

    console.log("AMPM value: " + ampm);

    setAddFromTime(time.$H + ":" + time.$m + " " + ampm);
  };
  const handleAddToTimeChange = (time, id) => {
    document.getElementById(id);
    var ampm = time.$H >= 12 ? "PM" : "AM";
    console.log(time.$H + ":" + time.$m + " " + ampm);

    console.log("AMPM value: " + ampm);

    setAddToTime(time.$H + ":" + time.$m + " " + ampm);
  };

  const handleChangeMonth = (plan, monthName, year) => {
    setPlan("");
    setDaycalender([]);
    setPlan(plan);
    // alert(year);
    setDaytabledata([]);
    setShowTable(false);
    console.log(plan);
    var date = new Date(year);
    console.log(date.getFullYear());

    let userObj = {
      json_type: " get audit branch",
      year: date.getFullYear(),
      audit_id: plan,
    };
    console.log(userObj);
    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
        JSON.stringify(userObj),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);
        if (JSON.parse(response.data).json_sts === "1") {
          let TableRowData = JSON.parse(response.data).data.map((item) => ({
            date: item.date,
            fromtime: item.from_time,
            totime: item.to_time,
            duration: item.duration,
            branch: item.branch,
          }));

          setRowsData(TableRowData);
          console.log(TableRowData);
        } else if (JSON.parse(response.data).json_sts === "2") {
          alert(JSON.parse(response.data).error_msg);
          setRowsData([]);
        }
      });

    if (makeItem.length != 0) {
      for (var C = 0; C < makeItem.length; C++) {
        if (makeItem[C].plant == plan) {
          monthName = makeItem[C].plan;
          break;
        }
      }
    }
    setMonth(monthName);
    // alert(monthName);

    let calenderDetails = {
      json_type: "calender",
      year: date.getFullYear(),
      audit_id: plan,
      month: monthName,
    };
    console.log(calenderDetails);
    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
        JSON.stringify(calenderDetails),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);
        if (JSON.parse(response.data).json_sts === "1") {
          let Calendermap = JSON.parse(response.data).data.map((days) => ({
            day: days.day,
            sch: days.sch,
          }));

          setDaycalender(Calendermap);
          console.log(Calendermap);
        } else if (JSON.parse(response.data).json_sts === "2") {
          alert(JSON.parse(response.data).error_msg);
          setDaycalender([]);
        }
      });
  };

  const handleShowTable = (e, branch) => {
    document.getElementById("RowIDValue" + e).style.display = "block";
    // alert(branch);
  };
  const handleHideTable = (e) => {
    document.getElementById("RowIDValue" + e).style.display = "none";
    // setShowTable(false);
  };
  const handleChangeAuditeEngg = (event, value) => {
    setSelectedAuditeeOptions(value);
    // console.log(value);
  };
  const handleChangeAuditorEngg = (event, value) => {
    setSelectedAuditorOptions(value);
    // console.log(value);
  };

  useEffect(() => {
    axios
      .get(
        "https://travel-api.schwingstetterindia.com/IpSrvc.svc/manager_list",
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        // console.log(response.data);
        var data = JSON.parse(response.data);
        var appno; //document.getElementById("ApproverList");

        for (var x = 0; x < data.length; x++) {
          var option = document.createElement("option");
          appno += "<option>" + data[x].m_n + "</option>";
        }
        document.getElementById("ApproverList").innerHTML = appno;
        console.log(data);
        setEnggName(data);
      });

    handleChangeYear(year);
  }, [props.auditId]);

  const handleSubmit = (count) => {
    // alert(count);
    var ListData = [];
    var id = GrowID;
    //alert(GrowID);
    for (var x = 0; x < count; x++) {
      //alert(x);
      if (document.getElementById("SubMainDate_" + x).value == "") {
        alert("Select Date.!");
        document.getElementById("SubFromTime_" + x).focus();
        return;
      } else if (document.getElementById("SubFromTime_" + x).value == "") {
        alert("Select From Time.!");
        document.getElementById("SubFromTime_" + x).focus();
        return;
      } else if (document.getElementById("SubToTime_" + x).value == "") {
        alert("Select To Time.!");
        document.getElementById("SubToTime_" + x).focus();
        return;
      } else if (document.getElementById("SubAuditee_" + x).value == "") {
        alert("Select Auditee Name.!");
        document.getElementById("SubAuditee_" + x).focus();
        return;
      } else if (document.getElementById("SubAuditor_" + x).value == "") {
        alert("Select Auditor Name.!");
        document.getElementById("SubAuditor_" + x).focus();
        return;
      } else {
        ListData.push({
          dept_date: document.getElementById("SubMainDate_" + x).value,
          dept: document.getElementById("SubDept_" + x).value,
          dept_fr_time: document.getElementById("SubFromTime_" + x).value,
          dept_to_time: document.getElementById("SubToTime_" + x).value,
          dept_dur: "2",
          audite_name: document
            .getElementById("SubAuditee_" + x)
            .value.split("-")[0]
            .trim(),
          audite_no: document
            .getElementById("SubAuditee_" + x)
            .value.split("-")[1]
            .trim(),
          auditor_name: document
            .getElementById("SubAuditor_" + x)
            .value.split("-")[0]
            .trim(),
          auditor_no: document
            .getElementById("SubAuditor_" + x)
            .value.split("-")[1]
            .trim(),
        });
      }
    }
    if (ListData.length != 0) {
      let userObj = {
        json_type: "audit branch",
        audit_id: plan,
        date: document.getElementById("MainDate_" + id).value,
        // from_time: document.getElementById("MainFromTime_" + id).value,
        // to_time: document.getElementById("MainToTime_" + id).value,
        duration: "2",
        branch: Gbranch,
        emp_name: sessionStorage.getItem("emp_name"),
        emp_no: sessionStorage.getItem("emp_no"),
        data: ListData,
      };
      console.log(userObj);
      axios
        .post(
          "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/schdule__audit",
          JSON.stringify(userObj),
          {
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
          }
        )
        .then((response) => {
          console.log(response.data);
          if (JSON.parse(response.data).json_sts === "1") {
            alert("Schduled Successfully.");
            handleClose();
            handleChangeYear(year);
          } else if (JSON.parse(response.data).json_sts === "2") {
            alert(JSON.parse(response.data).error_msg);
            //setRowsData([]);
          } else {
            alert(JSON.parse(response.data).error_msg);
          }
        });
    }
  };

  const handleInfo = (e, plan, branch, id) => {
    // alert(plan);
    // alert(branch);
    // alert(id);

    if (document.getElementById("MainDate_" + id).value == "") {
      alert("Select Date.!");
    }
    //   document.getElementById("MainDate_" + id).focus();
    //   return;
    // } else if (document.getElementById("MainFromTime_" + id).value == "") {
    //   alert("Select From Time.!");
    //   document.getElementById("MainFromTime_" + id).focus();
    //   return;
    // } else if (document.getElementById("MainToTime_" + id).value == "") {
    //   alert("Select To Time.!");

    //   document.getElementById("MainToTime_" + id).focus();
    else {
      setGbranch(branch);
      setGrowID(id);
      const getDept = {
        json_type: "get audit dept",
        branch: branch,
        audit_id: plan,
      };
      axios
        .post(
          "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
          JSON.stringify(getDept),
          {
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
          }
        )
        .then((response) => {
          console.log(response.data);
          let TableRowmodalData = JSON.parse(response.data).data.map(
            (item) => ({
              id: item.id,
              dept: item.dept,
              from_time: item.from_time,
              to_time: item.to_time,
              duration: item.duration,
              auditee: item.auditee,
              auditor: item.auditor,
              date: item.date,
            })
          );
          setModalData(TableRowmodalData);
          console.log(TableRowmodalData);
        });

      setOpenModal(true);
      setChildDate(document.getElementById("MainDate_" + id).value);
      console.log(document.getElementById("MainDate_" + id).value);
    }
  };
  const handleClose = () => {
    setOpenModal(false);
  };

  const chunkSize = 7;
  const chunks = [];
  const dates = dayCalender;

  for (let i = 0; i < dates.length; i += chunkSize) {
    const chunk = dates.slice(i, i + chunkSize);
    chunks.push(chunk);
  }
  const handlegetDaywise = (e) => {
    setShowTable(true);
    // alert(e);
    const auditYear = year;
    // alert(auditYear.getFullYear());
    const monthwise = month;
    const audit_id = plan;
    // alert(audit_id);
    const dayAuditdetails = {
      json_type: "daywise view",
      year: auditYear.getFullYear(),
      day: e,
      month: monthwise,
      audit_id: audit_id,
    };
    console.log(dayAuditdetails);

    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
        JSON.stringify(dayAuditdetails),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);

        let dayTable = JSON.parse(response.data).data.map((item) => ({
          audit_id: item.audit_id,
          date: item.date,
          fromtime: item.from_time,
          totime: item.to_time,
          branch: item.branch,
        }));
        setDaytabledata(dayTable);
      });
  };

  const handlePreviousMonth = (currentMonth) => {
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const currentMonthIndex = months.findIndex(
      (month) => month === currentMonth
    );
    let newMonthIndex = currentMonthIndex - 1;

    if (newMonthIndex < 0) {
      newMonthIndex = 11; // December
    }

    const newMonth = months[newMonthIndex];
    setMonth(newMonth);
    handleChangeMonthButton(newMonth, year);

    return newMonth;
  };

  const handleNextMonth = (currentMonth) => {
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const currentMonthIndex = months.findIndex(
      (month) => month === currentMonth
    );
    let newMonthIndex = currentMonthIndex + 1;

    if (newMonthIndex > 11) {
      newMonthIndex = 0; // January
    }

    const newMonth = months[newMonthIndex];
    setMonth(newMonth);
    handleChangeMonthButton(newMonth, year);
    return newMonth;
  };

  const handleChangeMonthButton = (newMonth, year) => {
    const calenderDetails = {
      json_type: "calender",
      year: dayjs(year).format("YYYY"),
      audit_id: plan,
      month: newMonth,
    };
    console.log(calenderDetails);
    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
        JSON.stringify(calenderDetails),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);
        if (JSON.parse(response.data).json_sts === "1") {
          let Calendermap = JSON.parse(response.data).data.map((days) => ({
            day: days.day,
            sch: days.sch,
          }));

          setDaycalender(Calendermap);
          console.log(Calendermap);
        } else if (JSON.parse(response.data).json_sts === "2") {
          alert(JSON.parse(response.data).error_msg);
          setDaycalender([]);
        }
      });
  };

  return (
    <React.Fragment>
      <div style={{ marginBottom: "2em" }}>
        <datalist id="ApproverList"></datalist>
        <AuditNavBar />

        <Modal
          open={modalOpen}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
          sx={{
            "& .MuiModal-backdrop": {
              backgroundColor: "#FFFFFF",
            },
          }}
        >
          <Box sx={style}>
            <Table
              component={Paper}
              sx={{ width: "100%", marginTop: "2rem" }}
              aria-label="customized table"
            >
              <TableHead
                style={{
                  backgroundColor: "#BBD2EC",
                  fontSize: "1.5rem",
                  fontFamily: "Times New Roman",
                }}
              >
                <TableRow style={{}}>
                  <TableCell
                    style={{
                      textAlign: "center",
                      fontSize: "1.5rem",
                      fontFamily: "Times New Roman",
                      color: "#000000",
                      fontWeight: 600,
                    }}
                  >
                    Date
                  </TableCell>
                  <TableCell
                    style={{
                      textAlign: "center",
                      fontSize: "1.5rem",
                      fontFamily: "Times New Roman",
                      color: "#000000",
                      fontWeight: 600,
                    }}
                  >
                    Time
                  </TableCell>
                  <TableCell
                    style={{
                      textAlign: "center",
                      fontSize: "1.5rem",
                      fontFamily: "Times New Roman",
                      color: "#000000",
                      fontWeight: 600,
                    }}
                  >
                    Duration
                  </TableCell>
                  <TableCell
                    style={{
                      textAlign: "left",
                      fontSize: "1.5rem",
                      fontFamily: "Times New Roman",
                      color: "#000000",
                      fontWeight: 600,
                    }}
                  >
                    Department
                  </TableCell>
                  <TableCell
                    style={{
                      textAlign: "center",
                      fontSize: "1.5rem",
                      fontFamily: "Times New Roman",
                      color: "#000000",
                      fontWeight: 600,
                    }}
                  >
                    Auditee
                  </TableCell>
                  <TableCell
                    style={{
                      textAlign: "center",
                      fontSize: "1.5rem",
                      fontFamily: "Times New Roman",
                      color: "#000000",
                      fontWeight: 600,
                    }}
                  >
                    Auditor
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {modalData &&
                  modalData.map((subrow, id1) => {
                    // alert(id1);
                    return (
                      <TableRow>
                        <TableCell
                          style={{
                            width: "15%",
                            textAlign: "center",
                          }}
                        >
                          {subrow.date ? (
                            <input
                              type="date"
                              style={{
                                border: "none",
                                fontSize: "1.2rem",
                                outline: "none",
                              }}
                              id={"SubMainDate_" + id1}
                              value={subrow.date}
                            />
                          ) : (
                            <FormControl sx={{ width: 145 }}>
                              <input
                                type="date"
                                style={{
                                  border: "none",
                                  fontSize: "1.2rem",
                                  outline: "none",
                                }}
                                id={"SubMainDate_" + id1}
                                defaultValue={childdate}
                              />
                            </FormControl>
                          )}
                        </TableCell>
                        <TableCell
                          style={{
                            width: "30%",
                            textAlign: "center",
                          }}
                        >
                          {subrow.from_time ? (
                            <input
                              type="time"
                              id={"SubFromTime_" + id1}
                              style={{
                                border: "none",
                                fontSize: "1.2rem",
                                outline: "none",
                              }}
                              value={subrow.from_time}
                            ></input>
                          ) : (
                            <input
                              type="time"
                              id={"SubFromTime_" + id1}
                              style={{
                                border: "none",
                                fontSize: "1.2rem",
                                outline: "none",
                              }}
                            ></input>
                          )}{" "}
                          -
                          {subrow.to_time ? (
                            <input
                              type="time"
                              id={"SubToTime_" + id1}
                              style={{
                                border: "none",
                                fontSize: "1.2rem",
                                outline: "none",
                              }}
                              value={subrow.to_time}
                            ></input>
                          ) : (
                            <input
                              type="time"
                              id={"SubToTime_" + id1}
                              style={{
                                border: "none",
                                fontSize: "1.2rem",
                                outline: "none",
                              }}
                            ></input>
                          )}
                        </TableCell>
                        <TableCell>
                          {subrow.duration ? (
                            <input
                              type="text"
                              id={"Subdur_" + id1}
                              style={{
                                border: "none",
                                fontSize: "1.2rem",
                                outline: "none",
                                width: "100%",
                                textAlign: "center",
                              }}
                              disabled={true}
                              value={subrow.duration}
                            ></input>
                          ) : (
                            <input
                              type="text"
                              id={"Subdur_" + id1}
                              style={{
                                border: "none",
                                fontSize: "1.2rem",
                                outline: "none",
                              }}
                              disabled={true}
                            ></input>
                          )}
                        </TableCell>
                        <TableCell>
                          <input
                            type="text"
                            id={"SubDept_" + id1}
                            style={{
                              border: "none",
                              fontSize: "1.2rem",
                              width: "100%",
                              textAlign: "left",
                              paddingLeft: "1rem",
                            }}
                            disabled={true}
                            value={subrow.dept}
                          ></input>
                        </TableCell>
                        <TableCell>
                          {subrow.auditee ? (
                            <input
                              type="text"
                              list="ApproverList"
                              id={"SubAuditee_" + id1}
                              style={{
                                border: "none",
                                fontSize: "1.2rem",
                                borderBottom: "solid 1px",
                                outline: "none",
                              }}
                              value={subrow.auditee}
                            />
                          ) : (
                            <input
                              type="text"
                              list="ApproverList"
                              id={"SubAuditee_" + id1}
                              style={{
                                border: "none",
                                fontSize: "1.2rem",
                                borderBottom: "solid 1px",
                                outline: "none",
                              }}
                            />
                          )}
                        </TableCell>
                        <TableCell>
                          {subrow.auditor ? (
                            <input
                              type="text"
                              list="ApproverList"
                              id={"SubAuditor_" + id1}
                              style={{
                                border: "none",
                                fontSize: "1.2rem",
                                borderBottom: "solid 1px",
                                outline: "none",
                              }}
                              value={subrow.auditor}
                            ></input>
                          ) : (
                            <input
                              type="text"
                              list="ApproverList"
                              id={"SubAuditor_" + id1}
                              style={{
                                border: "none",
                                fontSize: "1.2rem",
                                borderBottom: "solid 1px",
                                outline: "none",
                              }}
                            ></input>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
              </TableBody>
            </Table>
            <Grid
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Button
                sx={{
                  marginTop: "2rem",
                  color: "#FFFFFF",
                  height: 50,
                  width: "10%",
                  textAlign: "center",
                  backgroundColor: `${themes.bgColor.main}`,

                  "&:hover": {
                    backgroundColor: `${themes.bgColor.hover}`,
                  },
                }}
                onClick={() => {
                  handleSubmit(modalData.length);
                }}
              >
                Submit
              </Button>
            </Grid>

            <IconButton size="large" onClick={handleClose}>
              <CloseIcon fontSize="small" sx={styleIcon} />
            </IconButton>
          </Box>
        </Modal>

        <Box sx={{ width: "100%", typography: "body1", padding: "0px 1rem" }}>
          <TabContext value={value}>
            <Box sx={{ border: "none", innerHeight: 300 }}>
              <TabList
                onChange={handleChange}
                aria-label="lab API tabs example"
              >
                <TabHeading label="Schedule" value="1" />
                <TabHeading label="Scheduled" value="2" />
                <TabHeading label="Inprogress" value="3" />
                <TabHeading label="Completed" value="4" />
              </TabList>
            </Box>
            <TabPan value="1">
              {/* <Grid item xs={12} md={12} lg={12} sx={{ marginTop: "1rem" }}>
                <GridPaper elevation={4}>
                  <Grid
                    style={{
                      width: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "right",
                      paddingRight: "10rem",
                      color: "#000000",
                      fontSize: "1.5rem",
                      fontFamily: "Times New Roman",
                    }}
                  >
                    Audit schedule -
                    <FormControl
                      sx={{
                        width: 140,
                        paddingLeft: "1rem",
                      }}
                      size="small"
                    >
                      <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DatePicker
                          slotProps={{
                            textField: {
                              InputProps: {
                                disableUnderline: true,
                              },

                              variant: "standard",
                              sx: {
                                "& .MuiInputBase-input": {
                                  font: "unset !important",
                                  fontSize: "1.5rem !important",
                                  paddingTop: "0.5rem",
                                  color: "#000000",
                                },
                              },
                            },
                            layout: {
                              sx: {
                                [`.${pickersLayoutClasses.toolbar}`]: {
                                  "& .MuiPickersLayout-toolbar": {
                                    fontSize: "1.2rem !important",
                                  },
                                },
                                [`.${pickersLayoutClasses.contentWrapper}`]: {
                                  "& .MuiPickersYear-yearButton ": {
                                    fontSize: "1.2rem !important",
                                  },
                                },
                              },
                            },
                          }}
                          inputFormat="yyyy"
                          views={["year"]}
                          minDate={new Date("2018-01-01")}
                          maxDate={new Date("2033-01-01")}
                          value={year}
                          onChange={handleChangeYear}
                        />
                      </LocalizationProvider>
                    </FormControl>
                  </Grid>
                  <Grid
                    style={{
                      width: "5%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "right",
                      fontFamily: "Times New Roman",
                      fontSize: "1.3rem",
                    }}
                  >
                    IQA :
                  </Grid>
                  <Grid
                    style={{
                      width: "5%",
                      display: "flex",
                      alignItems: "center",
                      paddingLeft: "20px",
                      fontSize: "1.3rem",
                    }}
                  >
                    {auidtnum}
                  </Grid>
                  <Grid
                    style={{
                      width: "20%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "right",
                    }}
                  >
                    <FormControl
                      variant="standard"
                      size="small"
                      sx={{ width: 140 }}
                    >
                      <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select 2"
                        value={plan}
                        // disabled={disable}
                        onChange={(e) => {
                          handleChangeMonth(e.target.value, "", year);
                          setAuditNum(e.target.value);
                        }}
                        disableUnderline
                        sx={{
                          "& .MuiSelect-select.Mui-disabled ": {
                            WebkitTextFillColor: "#000000 !important",
                          },
                          "& .MuiSvgIcon-root": {
                            color: "#000000",
                          },
                          fontSize: "1.5rem",
                          fontFamily: "Times New Roman",
                          color: "#000000",
                        }}
                        MenuProps={{
                          disableScrollLock: true,
                        }}
                      >
                        {makeItem.map((id, key) => {
                          return (
                            <MenuItem
                              sx={{
                                fontSize: "1.3rem",
                                fontFamily: "Times New Roman",
                              }}
                              key={key}
                              value={id.plant}
                              name={id.plan}
                            >
                              {id.plan}
                            </MenuItem>
                          );
                        })}
                      </Select>
                    </FormControl>
                  </Grid>
                </GridPaper>
              </Grid> */}

              <Grid item xs={12} md={12} lg={12} sx={{ mt: 2 }}>
                <Paper elevation={4} sx={{ padding: 1 }}>
                  <Grid container item xs={12} md={12} lg={12}>
                    <Grid
                      container
                      justifyContent="right"
                      alignContent="center"
                      alignItems="center"
                      spacing={2}
                    >
                      <Grid
                        item
                        xs={12}
                        md={6}
                        lg={4}
                        sx={{ paddingLeft: "1rem" }}
                      >
                        <Grid
                          item
                          sx={{
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "right",
                            alignItems: "center",
                          }}
                        >
                          <Grid>
                            <Typography
                              sx={{
                                fontSize: "1.8rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              Audit Schedule :
                            </Typography>
                          </Grid>
                          <Grid sx={{ paddingLeft: "20px" }}>
                            <Typography
                              sx={{
                                fontSize: "2rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              <LocalizationProvider
                                dateAdapter={AdapterDateFns}
                              >
                                <DatePicker
                                  slotProps={{
                                    textField: {
                                      InputProps: {
                                        disableUnderline: true,
                                      },

                                      variant: "standard",
                                      sx: {
                                        width: "35%",
                                        "& .MuiInputBase-input": {
                                          font: "unset !important",
                                          fontSize: "1.5rem !important",
                                          paddingTop: "0.5rem",
                                          color: "#000000",
                                        },
                                      },
                                    },
                                    layout: {
                                      sx: {
                                        [`.${pickersLayoutClasses.toolbar}`]: {
                                          "& .MuiPickersLayout-toolbar": {
                                            fontSize: "1.2rem !important",
                                          },
                                        },
                                        [`.${pickersLayoutClasses.contentWrapper}`]:
                                          {
                                            "& .MuiPickersYear-yearButton ": {
                                              fontSize: "1.2rem !important",
                                            },
                                          },
                                      },
                                    },
                                  }}
                                  inputFormat="yyyy"
                                  views={["year"]}
                                  minDate={new Date("2018-01-01")}
                                  maxDate={new Date("2033-01-01")}
                                  value={year}
                                  onChange={handleChangeYear}
                                />
                              </LocalizationProvider>
                            </Typography>
                          </Grid>
                        </Grid>
                      </Grid>
                      <Grid
                        item
                        xs={12}
                        md={6}
                        lg={4}
                        sx={{ textAlign: "center" }}
                      >
                        <FormControl variant="standard" size="small">
                          <Select
                            labelId="demo-simple-select-label"
                            id="demo-simple-select 2"
                            value={plan}
                            // disabled={disable}
                            onChange={(e) => {
                              handleChangeMonth(e.target.value, "", year);
                              setAuditNum(e.target.value);
                            }}
                            disableUnderline
                            sx={{
                              "& .MuiSelect-select.Mui-disabled ": {
                                WebkitTextFillColor: "#000000 !important",
                              },
                              "& .MuiSvgIcon-root": {
                                color: "#000000",
                              },
                              fontSize: "1.5rem",
                              fontFamily: "Times New Roman",
                              color: "#000000",
                            }}
                            MenuProps={{
                              disableScrollLock: true,
                            }}
                          >
                            {makeItem.map((id, key) => {
                              return (
                                <MenuItem
                                  sx={{
                                    fontSize: "1.3rem",
                                    fontFamily: "Times New Roman",
                                  }}
                                  key={key}
                                  value={id.plant}
                                  name={id.plan}
                                >
                                  {id.plan}
                                </MenuItem>
                              );
                            })}
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid
                        item
                        xs={12}
                        md={6}
                        lg={3}
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.3rem",
                          textAlign: "center",
                        }}
                      >
                        IQA : {auidtnum}
                      </Grid>
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>

              <Grid
                item
                xs={12}
                md={12}
                lg={12}
                container
                direction="row"
                justifyContent="center"
                spacing={1}
                style={{
                  marginTop: "1rem",
                }}
              >
                <Grid item xs={12} md={12} lg={8}>
                  <Grid container direction="row" justifyContent="center">
                    <TableContainer>
                      <Table
                        sx={{ width: "100%" }}
                        aria-label="customized table"
                      >
                        <TableHead>
                          <TableRow>
                            {columnData &&
                              columnData.map((item) => (
                                <StyledTableCell
                                  key={item.label}
                                  align={item.align}
                                  style={{ width: item.width }}
                                >
                                  {item.label}
                                </StyledTableCell>
                              ))}
                          </TableRow>
                        </TableHead>
                      </Table>
                    </TableContainer>
                  </Grid>
                  <Grid>
                    {rowsData &&
                      rowsData.map((row, id) => {
                        return (
                          <Grid
                            container
                            direction="row"
                            justifyContent="center"
                            style={{
                              borderBottom: ` 1px solid ${themes.bgColor.color2}`,
                            }}
                          >
                            <Grid
                              item
                              style={{ width: "15%", borderRadius: "0px" }}
                            >
                              <GridPaper3>
                                {row.date ? (
                                  <input
                                    type="date"
                                    style={{
                                      border: "none",
                                      fontSize: "1.2rem",
                                      outline: "none",
                                    }}
                                    id={"MainDate_" + id}
                                    value={row.date}
                                    min={new Date().toISOString().split("T")[0]}
                                  />
                                ) : (
                                  <FormControl sx={{ width: 145 }}>
                                    <input
                                      type="date"
                                      style={{
                                        border: "none",
                                        fontSize: "1.2rem",
                                        outline: "none",
                                      }}
                                      id={"MainDate_" + id}
                                      min={
                                        new Date().toISOString().split("T")[0]
                                      }
                                    />
                                  </FormControl>
                                )}
                              </GridPaper3>
                            </Grid>
                            <Grid
                              item
                              style={{ width: "30%", borderRadius: "0px" }}
                              container
                              direction="row"
                            >
                              <Grid item style={{ width: "45%" }}>
                                <GridPaper3>
                                  {row.fromtime ? (
                                    <input
                                      type="time"
                                      id={"MainFromTime_" + id}
                                      style={{
                                        border: "none",
                                        fontSize: "1.2rem",
                                        outline: "none",
                                      }}
                                      value={row.fromtime}
                                    ></input>
                                  ) : (
                                    <FormControl
                                      variant="standard"
                                      sx={{ width: 100 }}
                                    >
                                      <input
                                        type="time"
                                        id={"MainFromTime_" + id}
                                        style={{
                                          border: "none",
                                          fontSize: "1.2rem",
                                          outline: "none",
                                        }}
                                      ></input>
                                    </FormControl>
                                  )}
                                </GridPaper3>
                              </Grid>
                              <Grid item style={{ width: "10%" }}>
                                <GridPaper3>
                                  <Typography
                                    sx={{ width: 10, padding: "6px 0px" }}
                                  >
                                    -
                                  </Typography>
                                </GridPaper3>
                              </Grid>
                              <Grid item style={{ width: "45%" }}>
                                <GridPaper3>
                                  {row.totime ? (
                                    <input
                                      type="time"
                                      id={"MainToTime_" + id}
                                      style={{
                                        border: "none",
                                        fontSize: "1.2rem",
                                        outline: "none",
                                      }}
                                      value={row.totime}
                                    ></input>
                                  ) : (
                                    <FormControl
                                      variant="standard"
                                      sx={{ width: 100 }}
                                    >
                                      <input
                                        type="time"
                                        id={"MainToTime_" + id}
                                        style={{
                                          border: "none",
                                          fontSize: "1.2rem",
                                          outline: "none",
                                        }}
                                      ></input>
                                    </FormControl>
                                  )}
                                </GridPaper3>
                              </Grid>
                            </Grid>
                            <Grid
                              item
                              style={{ width: "15%", borderRadius: "0px" }}
                            >
                              <GridPaper3
                              // onClick={() => handleDuration(fromTime, toTime)}
                              >
                                {row.duration}
                              </GridPaper3>
                            </Grid>
                            <Grid
                              item
                              style={{ width: "20%", borderRadius: "0px" }}
                            >
                              <GridPaper3>{row.branch}</GridPaper3>
                            </Grid>
                            <Grid
                              item
                              style={{ width: "20%", borderRadius: "0px" }}
                            >
                              <GridPaper3>
                                <InfoIcon
                                  style={{ cursor: "pointer" }}
                                  onClick={(e) => {
                                    handleInfo(row.date, plan, row.branch, id);
                                  }}
                                />
                              </GridPaper3>
                            </Grid>
                          </Grid>
                        );
                      })}
                  </Grid>
                </Grid>

                <Grid item xs={12} md={12} lg={4} container direction="column">
                  <Grid>
                    <GridPaper2>
                      <Button
                        onClick={(e) => {
                          handlePreviousMonth(month);
                        }}
                      >
                        <ArrowBackIosIcon
                          sx={{
                            width: "1.3em",
                            height: "1.3em",
                            color: "#FFFFFF",
                          }}
                        />
                      </Button>
                      <Grid
                        sx={{
                          fontSize: "1.6rem",
                          fontFamily: "Times New Roman",
                        }}
                      >
                        {month}
                      </Grid>
                      <Button
                        onClick={(e) => {
                          handleNextMonth(month);
                        }}
                      >
                        <ArrowForwardIosIcon
                          sx={{
                            width: "1.3em",
                            height: "1.3em",
                            color: "#FFFFFF",
                          }}
                        />
                      </Button>
                    </GridPaper2>

                    <Grid>
                      <Paper>
                        <TableContainer>
                          <Table
                            component={Paper}
                            sx={{ width: "100%" }}
                            aria-label="customized table"
                          >
                            <TableHead
                              style={{
                                backgroundColor: "#BBD2EC",
                                fontSize: "1.5rem",
                                fontFamily: "Times New Roman",
                              }}
                            >
                              <TableRow>
                                {columnHeaders &&
                                  columnHeaders.map((item) => (
                                    <TableCell
                                      key={item.label}
                                      align={item.align}
                                      sx={{
                                        width: item.width,
                                        fontSize: "1.2rem",
                                        borderLeft: "2px solid #FFFFFF",
                                        borderBottom: "2px solid #FFFFFF",
                                        "&:last-child": {
                                          borderRight: "2px solid #FFFFFF",
                                        },
                                      }}
                                    >
                                      {item.label}
                                    </TableCell>
                                  ))}
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {chunks.map((chunk, rowIndex) => (
                                <TableRow key={rowIndex}>
                                  {chunk.map((date, cellIndex) => (
                                    <React.Fragment>
                                      {date.sch === "1" ? (
                                        <TableCell
                                          sx={{ cursor: "pointer" }}
                                          onClick={(e) => {
                                            handlegetDaywise(date.day);
                                          }}
                                          style={{
                                            backgroundColor: "#74a2d8",
                                            color: "#FFFFFF",
                                            fontWeight: 700,
                                            fontSize: "1rem",
                                            border: "1px solid #FFFFFF",
                                          }}
                                          key={cellIndex}
                                          align="center"
                                        >
                                          {date.day}
                                        </TableCell>
                                      ) : (
                                        <TableCell
                                          sx={{
                                            fontSize: "1rem",
                                            borderLeft: "2px solid #BBD2EC",
                                            borderBottom: "2px solid #BBD2EC",
                                            "&:last-child": {
                                              borderRight: "2px solid #BBD2EC",
                                            },
                                          }}
                                          align="center"
                                          key={cellIndex}
                                        >
                                          {date.day}
                                        </TableCell>
                                      )}
                                    </React.Fragment>
                                  ))}
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </TableContainer>
                      </Paper>
                    </Grid>
                  </Grid>
                  {showTable === true ? (
                    <Grid sx={{ marginTop: "1rem" }}>
                      <GridPaper2>Daywise View</GridPaper2>
                      <Grid>
                        <Paper>
                          <Daywise data={daytabledata} />
                        </Paper>
                      </Grid>
                    </Grid>
                  ) : (
                    ""
                  )}
                </Grid>
              </Grid>
            </TabPan>
            <TabPan value="2">
              <Scheduled audit_id={plan} year={year} mon={month} />
            </TabPan>
            <TabPan value="3">
              <Inprogress audit_id={plan} year={year} mon={month} />
            </TabPan>
            <TabPan value="4">
              <Completed audit_id={plan} year={year} mon={month} />
            </TabPan>
          </TabContext>
        </Box>
      </div>

      {/* <Grid sx={{ marginTop: "1em" }}>
        <Footer />
      </Grid> */}
    </React.Fragment>
  );
};

export default Auditor;
