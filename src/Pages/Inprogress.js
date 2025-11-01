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

const Inprogress = (props) => {
  const [scheduledata, setSechudleData] = useState([]);
  const [modalOpen, setOpenModal] = useState(false);
  const [modalData, setModalData] = useState([]);
  const [plan, setPlan] = useState([]);
  const [makeItem, setMakeItem] = useState([]);
  const [year, setYear] = useState("");
  const [disable, setDisable] = useState(false);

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

  const handleInfo = (plan, branch, id) => {
    const getDept = {
      json_type: "get audit dept inprogress",
      branch: branch,
      audit_id: plan,
    };
    console.log(getDept);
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
        let TableRowmodalData = JSON.parse(response.data).data.map((item) => ({
          id: item.id,
          dept: item.dept,
          from_time: item.from_time,
          to_time: item.to_time,
          duration: item.duration,
          auditee: item.auditee,
          auditor: item.auditor,
          date: item.date,
        }));
        setModalData(TableRowmodalData);
        console.log(TableRowmodalData);
      });

    setOpenModal(true);
  };

  const handleChangeMonth = (plan) => {
    setPlan(plan);
  };

  useEffect(() => {
    const Scheduled = {
      json_type: "get inprogress data",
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
                    width: "10%",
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
                    width: "15%",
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
                    width: "15%",
                  }}
                >
                  Duration
                </TableCell>
                <TableCell
                  style={{
                    textAlign: "center",
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    color: "#000000",
                    fontWeight: 600,
                    width: "15%",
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
                    width: "20%",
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
                    width: "20%",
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
                          width: "10%",
                          textAlign: "center",
                          fontSize: "1.2rem",
                        }}
                      >
                        {subrow.date}
                      </TableCell>
                      <TableCell
                        style={{
                          width: "15%",
                          textAlign: "center",
                          fontSize: "1.2rem",
                        }}
                      >
                        <span>{`${subrow.from_time}  -  ${subrow.to_time}`}</span>
                      </TableCell>
                      <TableCell
                        style={{
                          width: "15%",
                          textAlign: "center",
                          fontSize: "1.2rem",
                        }}
                      >
                        {subrow.duration}
                      </TableCell>
                      <TableCell
                        style={{
                          width: "15%",
                          textAlign: "center",
                          fontSize: "1.2rem",
                        }}
                      >
                        {subrow.dept}
                      </TableCell>
                      <TableCell
                        style={{
                          width: "20%",
                          textAlign: "center",
                          fontSize: "1.2rem",
                        }}
                      >
                        {subrow.auditee}
                      </TableCell>
                      <TableCell
                        style={{
                          width: "20%",
                          textAlign: "center",
                          fontSize: "1.2rem",
                        }}
                      >
                        {subrow.auditor}
                      </TableCell>
                    </TableRow>
                  );
                })}
            </TableBody>
          </Table>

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
                onChange={(e) => {
                  handleChangeMonth(e.target.value);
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
        <Grid item xs={11} style={{ marginTop: "1rem", marginLeft: "10rem" }}>
          <TableContainer sx={{ width: "90%" }} aria-label="customized table">
            <Table>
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

              <TableBody>
                {scheduledata &&
                  scheduledata.map((row, id) => {
                    // alert(id1);
                    return (
                      <TableRow style={{ borderBottom: "2px solid #000000" }}>
                        <TableCell
                          style={{
                            width: "10%",
                            textAlign: "center",
                            fontSize: "1.2rem",
                          }}
                        >
                          {row.date}
                        </TableCell>
                        <TableCell
                          style={{
                            width: "15%",
                            textAlign: "center",
                            fontSize: "1.2rem",
                          }}
                        >
                          <span>{`${row.from_time}  -  ${row.to_time}`}</span>
                        </TableCell>
                        <TableCell
                          style={{
                            width: "10%",
                            textAlign: "center",
                            fontSize: "1.2rem",
                          }}
                        >
                          {row.duration}
                        </TableCell>

                        <TableCell
                          style={{
                            width: "20%",
                            textAlign: "center",
                            fontSize: "1.2rem",
                          }}
                        >
                          {row.branch}
                        </TableCell>
                        <TableCell
                          style={{
                            width: "20%",
                            textAlign: "center",
                            fontSize: "1.2rem",
                          }}
                        >
                          <InfoIcon
                            style={{ cursor: "pointer" }}
                            onClick={(e) => {
                              handleInfo(props.audit_id, row.branch, id);
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    );
                  })}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      </Grid>
    </React.Fragment>
  );
};

export default Inprogress;
