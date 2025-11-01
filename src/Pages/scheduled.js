import { Grid, MenuItem, Select } from "@mui/material";
import React, { useEffect, useState } from "react";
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
import { GridPaper, GridPaper3, StyledTableCell } from "../Styles/Styles";
import { themes } from "../Themes/theme";
import InfoIcon from "@mui/icons-material/Info";
import axios from "axios";
import Box from "@mui/material/Box";
import CloseIcon from "@mui/icons-material/Close";
import { sub } from "date-fns";
import {
  DatePicker,
  LocalizationProvider,
  pickersLayoutClasses,
} from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

const columnData = [
  { label: "Date", align: "center", width: "15%" },
  { label: "Time", align: "center", width: "30%" },
  { label: "Duration", align: "center", width: "15%" },
  { label: "Branch", align: "center", width: "20%" },
  { label: "Info", align: "center", width: "20%" },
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

const Scheduled = (props) => {
  const [scheduledata, setSechudleData] = useState([]);
  const [modalOpen, setOpenModal] = useState(false);
  const [modalData, setModalData] = useState([]);
  const [Gbranch, setGbranch] = useState("");
  const [GrowID, setGrowID] = useState("");
  const [fromTime, setFromTime] = useState("");
  const [updatevalues, setUpdatedValues] = useState([]);
  const [plan, setPlan] = useState([]);
  const [makeItem, setMakeItem] = useState([]);
  const [year, setYear] = useState("");
  const [disable, setDisable] = useState(false);

  const handleInfo = (plan, branch, id) => {
    if (document.getElementById("MainDate_" + id).value == "") {
      alert("Select Date.!");
      document.getElementById("MainDate_" + id).focus();
      return;
    } else if (document.getElementById("MainFromTime_" + id).value == "") {
      alert("Select From Time.!");
      document.getElementById("MainFromTime_" + id).focus();
      return;
    } else if (document.getElementById("MainToTime_" + id).value == "") {
      alert("Select To Time.!");

      document.getElementById("MainToTime_" + id).focus();
    } else {
      setGbranch(branch);
      setGrowID(id);
      const getDept = {
        json_type: "get audit dept schdule",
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
    }
  };

  const handleChangeYear = (abc) => {
    setMakeItem([]);
    setDisable(true);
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

        let monthItem = JSON.parse(response.data).data.map((item) => ({
          plan: item.plan_1,
          plant: item.plant_1_id,
        }));
        // alert(sessionStorage.getItem("auditlevel"));
        // if (sessionStorage.getItem("auditlevel") == "1") {
        //   handleChangeMonth(
        //     JSON.parse(response.data).data[0].plant_1_id,
        //     JSON.parse(response.data).data[0].plan_1
        //   );
        // } else if (sessionStorage.getItem("auditlevel") == "2") {
        //   handleChangeMonth(
        //     JSON.parse(response.data).data[1].plant_1_id,
        //     JSON.parse(response.data).data[1].plan_1
        //   );
        // }
        setMakeItem(monthItem);
        console.log(monthItem);
      });
    let userStr = JSON.stringify(userObj);
    console.log(userStr);
  };
  // const handleChangeMonth = (plan) => {
  //   setPlan(plan);
  // };

  useEffect(() => {
    const Scheduled = {
      json_type: "get schduled data",
      audit_id: props.audit_id,
    };
    console.log(Scheduled);
    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
        JSON.stringify(Scheduled),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);

        let scheduledTable = JSON.parse(response.data).data.map((item) => ({
          branch: item.branch,
          date: item.date,
          from_time: item.from_time,
          to_time: item.to_time,
          duration: item.duration,
        }));
        setSechudleData(scheduledTable);
      });

    handleChangeYear(props.year);
  }, [props.audit_id]);

  const handleClose = () => {
    setOpenModal(false);
    setModalData([]);
  };

  const handleUpdate = (count) => {
    // alert(count);
    var ListData = [];
    var id = GrowID;
    //alert(GrowID);
    for (var x = 0; x < count; x++) {
      //alert(x);
      if (document.getElementById("SubMainDate_" + x).value == "") {
        alert("Select Date.!");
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
        audit_id: props.audit_id,
        date: document.getElementById("MainDate_" + id).value,
        from_time: document.getElementById("MainFromTime_" + id).value,
        to_time: document.getElementById("MainToTime_" + id).value,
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
            alert("Updated Successfully.");
            handleClose();
          } else if (JSON.parse(response.data).json_sts === "2") {
            alert(JSON.parse(response.data).error_msg);
            //setRowsData([]);
          } else {
            alert(JSON.parse(response.data).error_msg);
          }
        });
      let userStr = JSON.stringify(userObj);
      console.log(userStr);
    }
  };

  return (
    <React.Fragment>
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
                            defaultValue={subrow.date}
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
                            defaultValue={subrow.from_time}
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
                            defaultValue={subrow.to_time}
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
                            defaultValue={subrow.auditee}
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
                            defaultValue={subrow.auditor}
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
                handleUpdate(modalData.length);
              }}
            >
              Update
            </Button>
          </Grid>

          <IconButton size="large" onClick={handleClose}>
            <CloseIcon fontSize="small" sx={styleIcon} />
          </IconButton>
        </Box>
      </Modal>

      <Grid item xs={12}>
        <GridPaper>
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
                        "& .MuiInputBase-input.Mui-disabled": {
                          WebkitTextFillColor: "#000000",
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
                  disabled={disable}
                  onChange={handleChangeYear}
                />
              </LocalizationProvider>
            </FormControl>
          </Grid>
          <Grid
            style={{
              width: "20%",
              display: "flex",
              alignItems: "center",
              justifyContent: "right",
            }}
          >
            <FormControl variant="standard" size="small" sx={{ width: 140 }}>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select 2"
                value={props.mon}
                disabled={disable}
                // onChange={(e) => {
                //   handleChangeMonth(e.target.value);
                // }}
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
                <MenuItem
                  sx={{
                    fontFamily: "Times New Roman",
                  }}
                  value={props.mon}
                >
                  {props.mon}
                </MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </GridPaper>
      </Grid>

      <Grid
        item
        container
        direction="row"
        justifyContent="center"
        spacing={1}
        style={
          {
            // paddingLeft: "1.3rem",
            // paddingRight: "1.3rem",
            // marginTop: "0.1rem",
          }
        }
      >
        <Grid item xs={11} style={{ marginTop: "1rem" }}>
          <Grid container direction="row" justifyContent="center">
            <TableContainer>
              <Table sx={{ width: "100%" }} aria-label="customized table">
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
            {scheduledata &&
              scheduledata.map((row, id) => {
                return (
                  <Grid
                    container
                    direction="row"
                    justifyContent="center"
                    style={{
                      borderBottom: ` 1px solid ${themes.bgColor.color2}`,
                    }}
                  >
                    <Grid item style={{ width: "15%", borderRadius: "0px" }}>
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
                          {row.from_time ? (
                            <input
                              type="time"
                              id={"MainFromTime_" + id}
                              style={{
                                border: "none",
                                fontSize: "1.2rem",
                                outline: "none",
                              }}
                              value={row.from_time}
                            ></input>
                          ) : (
                            <FormControl variant="standard" sx={{ width: 100 }}>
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
                          <Typography sx={{ width: 10, padding: "6px 0px" }}>
                            -
                          </Typography>
                        </GridPaper3>
                      </Grid>
                      <Grid item style={{ width: "45%" }}>
                        <GridPaper3>
                          {row.to_time ? (
                            <input
                              type="time"
                              id={"MainToTime_" + id}
                              style={{
                                border: "none",
                                fontSize: "1.2rem",
                                outline: "none",
                              }}
                              value={row.to_time}
                            ></input>
                          ) : (
                            <FormControl variant="standard" sx={{ width: 100 }}>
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
                    <Grid item style={{ width: "15%", borderRadius: "0px" }}>
                      <GridPaper3
                      // onClick={() => handleDuration(fromTime, toTime)}
                      >
                        {row.duration}
                      </GridPaper3>
                    </Grid>
                    <Grid item style={{ width: "20%", borderRadius: "0px" }}>
                      <GridPaper3>{row.branch}</GridPaper3>
                    </Grid>
                    <Grid item style={{ width: "20%", borderRadius: "0px" }}>
                      <GridPaper3>
                        <InfoIcon
                          style={{ cursor: "pointer" }}
                          onClick={(e) => {
                            handleInfo(props.audit_id, row.branch, id);
                          }}
                        />
                      </GridPaper3>
                    </Grid>
                  </Grid>
                );
              })}
          </Grid>
        </Grid>
      </Grid>
    </React.Fragment>
  );
};

export default Scheduled;
