import React, { useEffect } from "react";
import Grid from "@mui/material/Grid";
import { useState } from "react";
import { GridPaper, StyledTableCell, StyledTableRow } from "../Styles/Styles";

import AuditNavBar from "../Containers/AuditNavBar";
import axios from "axios";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { pickersLayoutClasses } from "@mui/x-date-pickers";
import StarIcon from "@mui/icons-material/Star";

import {
  Table,
  TableBody,
  TableContainer,
  TableRow,
  TableCell,
  TableHead,
  Button,
  CircularProgress,
  Paper,
} from "@mui/material";
import { themes } from "../Themes/theme";
import yearsToMonths from "date-fns/fp/yearsToMonths/index.js";

const columnData = [
  {
    label: "Function/Process",
    align: "center",
    width: "8%",
  },
  {
    label: "Jan",
    align: "center",
    width: "8%",
  },
  {
    label: "Feb",
    align: "center",
    width: "8%",
  },
  {
    label: "Mar",
    align: "center",
    width: "8%",
  },
  {
    label: "Apr",
    align: "center",
    width: "8%",
  },
  {
    label: "May",
    align: "center",
    width: "8%",
  },
  {
    label: "Jun",
    align: "center",
    width: "8%",
  },
  {
    label: "Jul",
    align: "center",
    width: "8%",
  },

  {
    label: "Aug",
    align: "center",
    width: "8%",
  },
  {
    label: "Sep",
    align: "center",
    width: "8%",
  },
  {
    label: "Oct",
    align: "center",
    width: "8%",
  },
  {
    label: "Nov",
    align: "center",
    width: "8%",
  },
  {
    label: "Dec",
    align: "center",
    width: "8%",
  },
];

const MRfile = () => {
  const [month1, setMonth1] = useState("Audit 1");
  const [month2, setMonth2] = useState("Audit 2");
  const [year, setYear] = useState(new Date());
  const [rowsData, setRowsData] = useState([]);
  const [disable, setDisable] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChangeMonth1 = (event) => {
    setMonth1(event.target.value);
  };

  const handleChangeMonth2 = (event) => {
    setMonth2(event.target.value);
  };
  const handleChangeYear = (abc) => {
    var date = new Date(abc);
    console.log(date.getFullYear());
    setYear(abc);

    let userObj = {
      json_type: "annual audit data",
      year: date.getFullYear(),
    };
    console.log(userObj);
    setLoading(true);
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
          let TableData = JSON.parse(response.data).data.map((item) => ({
            department: item.dept,
            jan: item.jan,
            feb: item.feb,
            mar: item.mar,
            apr: item.apr,
            may: item.may,
            jun: item.june,
            jul: item.july,
            aug: item.aug,
            sep: item.sept,
            oct: item.oct,
            nov: item.nov,
            dec: item.dec,
          }));

          setRowsData(TableData);
          setMonth1(JSON.parse(response.data).plan_1);
          setMonth2(JSON.parse(response.data).plan_2);
          setDisable(true);
        } else if (JSON.parse(response.data).json_sts === "2") {
          alert(JSON.parse(response.data).error_msg);
          setRowsData([]);
          setDisable(false);
          setMonth1("Audit1");
          setMonth2("Audit2");
        }
        setLoading(false);
      });
    let userStr = JSON.stringify(userObj);
    console.log(userStr);
  };

  const handleSave = (e) => {
    var date = new Date(year);
    console.log(date.getFullYear());
    setYear(year);

    let userObj = {
      json_type: "annual audit plan",
      year: date.getFullYear(),
      plan_1: month1,
      plan_2: month2,
      emp_no: sessionStorage.getItem("emp_no"),
      emp_name: sessionStorage.getItem("emp_name"),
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
          handleChangeYear(year);
        } else if (JSON.parse(response.data).json_sts === "2") {
          alert(JSON.parse(response.data).error_msg);
          setRowsData([]);
          setDisable(false);
          setMonth1("Audit1");
          setMonth2("Audit2");
        }
      });
    let userStr = JSON.stringify(userObj);
    console.log(userStr);
  };

  useEffect(() => {
    var year = new Date();
    setYear(year);
    // alert(year.getFullYear());
    handleChangeYear(year);
  }, []);

  return (
    <div>
      <AuditNavBar />
      {loading ? (
        <Grid>
          <CircularProgress color="inherit" />
        </Grid>
      ) : (
        <Grid>
          <Grid
            item
            xs={12}
            md={12}
            lg={12}
            style={{
              marginLeft: "1.3rem",
              marginRight: "1.3rem",
              marginTop: "0.5rem",
            }}
          >
            <Paper
              elevation={4}
              sx={{
                width: "100%",
                height: 50,

                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Grid
                xs={12}
                md={12}
                lg={6}
                style={{
                  width: "60%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "right",
                  paddingRight: "10rem",
                  fontSize: "1.5rem",
                  fontFamily: "Times New Roman",
                }}
              >
                Annual Audit Plan -
                <FormControl
                  sx={{
                    width: "15%",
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
              {year === "" ? setYear(new Date()) : <></>}

              <Grid
                xs={12}
                md={12}
                lg={2.5}
                style={{
                  width: "25%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "right",
                }}
              >
                <FormControl
                  variant="standard"
                  size="small"
                  sx={{ width: "30%" }}
                >
                  {" "}
                  <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select 2"
                    value={month1}
                    onChange={handleChangeMonth1}
                    disabled={disable}
                    renderValue={(selected) => {
                      if (selected.length === 0) {
                        return (
                          <em style={{ fontSize: "2rem", color: "#FFFFFF" }}>
                            Plan 1
                          </em>
                        );
                      }
                      return selected;
                    }}
                    disableUnderline
                    sx={{
                      "& .MuiSvgIcon-root": {
                        color: "#000000",
                      },
                      "& .MuiSelect-select.Mui-disabled ": {
                        WebkitTextFillColor: "#000000 !important",
                      },
                      fontSize: "1.5rem",
                      fontFamily: "Times New Roman",
                      color: "#000000",
                    }}
                    MenuProps={{
                      disableScrollLock: true,
                    }}
                  >
                    <MenuItem disabled value="">
                      <em>Plan 1 </em>
                    </MenuItem>
                    <MenuItem value={"January"}>January</MenuItem>
                    <MenuItem value={"February"}>February</MenuItem>
                    <MenuItem value={"March"}>March</MenuItem>
                    <MenuItem value={"April"}>April</MenuItem>
                    <MenuItem value={"May"}>May</MenuItem>
                    <MenuItem value={"June"}>June</MenuItem>
                    <MenuItem value={"July"}>July</MenuItem>
                    <MenuItem value={"August"}>August</MenuItem>
                    <MenuItem value={"September"}>September</MenuItem>
                    <MenuItem value={"October"}>October</MenuItem>
                    <MenuItem value={"November"}>November</MenuItem>
                    <MenuItem value={"December"}>December</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid
                xs={12}
                md={12}
                lg={2.5}
                style={{
                  width: "25%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <FormControl variant="standard" sx={{ width: "35%" }}>
                  <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value={month2}
                    onChange={handleChangeMonth2}
                    disabled={disable}
                    renderValue={(selected) => {
                      if (selected.length === 0) {
                        return (
                          <em style={{ fontSize: "2rem", color: "#FFFFFF" }}>
                            Plan 1
                          </em>
                        );
                      }
                      return selected;
                    }}
                    disableUnderline
                    MenuProps={{
                      disableScrollLock: true,
                    }}
                    sx={{
                      "& .MuiSvgIcon-root": {
                        color: "#000000",
                      },
                      "& .MuiSelect-select.Mui-disabled ": {
                        WebkitTextFillColor: "#000000 !important",
                      },
                      fontSize: "1.5rem",
                      fontFamily: "Times New Roman",
                      color: "#000000",
                    }}
                  >
                    <MenuItem disabled value="">
                      <em>Plan 2 </em>
                    </MenuItem>
                    <MenuItem value={"January"}>January</MenuItem>
                    <MenuItem value={"February"}>February</MenuItem>
                    <MenuItem value={"March"}>March</MenuItem>
                    <MenuItem value={"April"}>April</MenuItem>
                    <MenuItem value={"May"}>May</MenuItem>
                    <MenuItem value={"June"}>June</MenuItem>
                    <MenuItem value={"July"}>July</MenuItem>
                    <MenuItem value={"August"}>August</MenuItem>
                    <MenuItem value={"September"}>September</MenuItem>
                    <MenuItem value={"October"}>October</MenuItem>
                    <MenuItem value={"November"}>November</MenuItem>
                    <MenuItem value={"December"}>December</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid
                xs={12}
                md={12}
                lg={1}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Button
                  sx={{
                    "&.Mui-disabled": {
                      backgroundColor: `${themes.bgColor.hover}`,
                      color: "white",
                      opacity: 0.5,
                    },
                    fontSize: "1rem",
                    color: "white",
                    backgroundColor: "#003366",
                  }}
                  onClick={(e) => handleSave(e)}
                  disabled={disable}
                >
                  Save
                </Button>
              </Grid>
            </Paper>
          </Grid>
          <Grid
            item
            xs={12}
            md={12}
            lg={12}
            style={{
              paddingLeft: "1.3rem",
              paddingRight: "1.3rem",
              marginTop: "0.5rem",
            }}
          >
            <TableContainer sx={{ maxHeight: 750 }}>
              <Table stickyHeader aria-label="customized table">
                <TableHead>
                  <TableRow>
                    {columnData &&
                      columnData.map((item) => (
                        <StyledTableCell
                          key={item.label}
                          align={item.align}
                          style={{ minWidth: item.minWidth }}
                        >
                          {item.label}
                        </StyledTableCell>
                      ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rowsData &&
                    rowsData.map((row) => {
                      return (
                        <StyledTableRow key={row.name}>
                          <StyledTableCell
                            style={{
                              borderBottom: "1px solid ",
                              padding: "10px 10px 10px 5rem",
                            }}
                          >
                            {row.department}
                          </StyledTableCell>
                          <StyledTableCell
                            align="center"
                            style={{
                              borderBottom: "1px solid ",
                              padding: "10px",
                            }}
                          >
                            {row.jan === "Yes" ? <StarIcon /> : ""}
                          </StyledTableCell>
                          <StyledTableCell
                            align="center"
                            style={{
                              borderBottom: "1px solid ",
                              padding: "10px",
                            }}
                          >
                            {row.feb === "Yes" ? <StarIcon /> : ""}
                          </StyledTableCell>
                          <StyledTableCell
                            align="center"
                            style={{
                              borderBottom: "1px solid ",
                              padding: "10px",
                            }}
                          >
                            {row.mar === "Yes" ? <StarIcon /> : ""}
                          </StyledTableCell>
                          <StyledTableCell
                            align="center"
                            style={{
                              borderBottom: "1px solid ",
                              padding: "10px",
                            }}
                          >
                            {row.apr === "Yes" ? <StarIcon /> : ""}
                          </StyledTableCell>
                          <StyledTableCell
                            align="center"
                            style={{
                              borderBottom: "1px solid ",
                              padding: "10px",
                            }}
                          >
                            {row.may === "Yes" ? <StarIcon /> : ""}
                          </StyledTableCell>
                          <StyledTableCell
                            align="center"
                            style={{
                              borderBottom: "1px solid ",
                              padding: "10px",
                            }}
                          >
                            {row.jun === "Yes" ? <StarIcon /> : ""}
                          </StyledTableCell>
                          <StyledTableCell
                            align="center"
                            style={{
                              borderBottom: "1px solid ",
                              padding: "10px",
                            }}
                          >
                            {row.jul === "Yes" ? <StarIcon /> : ""}
                          </StyledTableCell>
                          <StyledTableCell
                            align="center"
                            style={{
                              borderBottom: "1px solid ",
                              padding: "10px",
                            }}
                          >
                            {row.aug === "Yes" ? <StarIcon /> : ""}
                          </StyledTableCell>
                          <StyledTableCell
                            align="center"
                            style={{
                              borderBottom: "1px solid ",
                              padding: "10px",
                            }}
                          >
                            {row.sep === "Yes" ? <StarIcon /> : ""}
                          </StyledTableCell>
                          <StyledTableCell
                            align="center"
                            style={{
                              borderBottom: "1px solid ",
                              padding: "10px",
                            }}
                          >
                            {row.oct === "Yes" ? <StarIcon /> : ""}
                          </StyledTableCell>
                          <StyledTableCell
                            align="center"
                            style={{
                              paddingLeft: "3rem",
                              borderBottom: "1px solid ",
                              padding: "10px",
                            }}
                          >
                            {row.nov === "Yes" ? <StarIcon /> : ""}
                          </StyledTableCell>
                          <StyledTableCell
                            align="center"
                            style={{
                              paddingLeft: "3rem",
                              borderBottom: "1px solid ",
                              padding: "10px",
                            }}
                          >
                            {row.dec === "Yes" ? <StarIcon /> : ""}
                          </StyledTableCell>
                        </StyledTableRow>
                      );
                    })}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
        </Grid>
      )}
    </div>
  );
};

export default MRfile;
