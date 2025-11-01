import {
  Button,
  CircularProgress,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import React from "react";
import axios from "axios";
import { GridPaper2, StyledTableCell } from "../Styles/Styles";
import { useState, useEffect } from "react";
import { themes } from "../Themes/theme";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";

import LoadingProgress from "./LoadingProgress";
const Column = [
  { label: "ClauseRef", align: "center", width: "30%" },
  { label: "Observation", align: "center", width: "30%" },
  { label: "Status", align: "center", width: "35%" },
  { label: "Add", align: "center", width: "35%" },
];
const initialRow = {
  id: 1,
  clas_ref: "",
  obs: "",
  status: "", // Set default status as needed
};
const AuditeeDetails = (props) => {
  const rows = props.data;
  const data = props.data.data;
  const [showtablecell, setTablecell] = useState([initialRow]);
  const [loading, setLoading] = useState(false);
  var addData = [];

  const handleAddRow = () => {
    const newRow = {
      id: showtablecell.length + 1,
      clas_ref: "",
      obs: "",
      status: "",
    };
    setTablecell([...showtablecell, newRow]); // Add the new row to the rows state
  };

  if (data && data.length > 0) {
    // Check if data is not null/undefined and is not an empty array
    for (let x = 0; x < data.length; x++) {
      addData.push({
        id: x,
        clas_ref: data[x].clas_ref,
        obs: data[x].obs,
        status: data[x].status,
      });
    }
  }

  const saveAuditorObs = (a_id, branch, dept) => {
    console.log(showtablecell);
    var ObsData = [];
    if (showtablecell.length == 0) {
      alert("Enter Observation Details(Click Add Button)");
      return;
    }
    for (var x = 0; x < showtablecell.length; x++) {
      if (document.getElementById("ClauseRef_" + x).value == "") {
        alert("Enter Clause Ref.");
        document.getElementById("ClauseRef_" + x).focus();
        return;
      } else if (document.getElementById("Observation_" + x).value == "") {
        alert("Enter Observation");
        document.getElementById("Observation_" + x).focus();
        return;
      } else if (
        document.getElementById("CheckPointOP_" + x).checked == false &&
        document.getElementById("CheckPointON_" + x).checked == false &&
        document.getElementById("CheckPointOI_" + x).checked == false &&
        document.getElementById("CheckPointNC_" + x).checked == false
      ) {
        alert("Select Status");
        return;
      } else {
        var statusFlag = "1";
        if (document.getElementById("CheckPointOP_" + x).checked == true) {
          statusFlag = "1";
        } else if (
          document.getElementById("CheckPointON_" + x).checked == true
        ) {
          statusFlag = "2";
        } else if (
          document.getElementById("CheckPointOI_" + x).checked == true
        ) {
          statusFlag = "3";
        } else if (
          document.getElementById("CheckPointNC_" + x).checked == true
        ) {
          statusFlag = "4";
        }
        ObsData.push({
          cls_ref: document.getElementById("ClauseRef_" + x).value,
          obs: document.getElementById("Observation_" + x).value,
          obs_status: statusFlag,
        });
      }
    }

    let objData = {
      json_type: "auditor obs save",
      audit_id: a_id,
      data: ObsData,
      branch: branch,
      dept: dept,
    };
    console.log(objData);
    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/schdule__audit",
        JSON.stringify(objData),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);
        if (JSON.parse(response.data).json_sts === "1") {
          alert("Saved Successfully.");
        } else if (JSON.parse(response.data).json_sts === "2") {
          alert(JSON.parse(response.data).error_msg);
        } else {
          alert(JSON.parse(response.data).error_msg);
        }
      });
  };
  const submitAuditorObs = (a_id, branch, dept) => {
    var ObsData = [];
    if (showtablecell.length == 0) {
      alert("Enter Observation Details(Click Add Button)");
      return;
    }
    for (var x = 0; x < showtablecell.length; x++) {
      if (document.getElementById("ClauseRef_" + x).value == "") {
        alert("Enter Clause Ref.");
        document.getElementById("ClauseRef_" + x).focus();
        return;
      } else if (document.getElementById("Observation_" + x).value == "") {
        alert("Enter Observation");
        document.getElementById("Observation_" + x).focus();
        return;
      } else if (
        document.getElementById("CheckPointOP_" + x).checked == false &&
        document.getElementById("CheckPointON_" + x).checked == false &&
        document.getElementById("CheckPointOI_" + x).checked == false &&
        document.getElementById("CheckPointNC_" + x).checked == false
      ) {
        alert("Select Status");
        return;
      } else {
        var statusFlag = "1";
        if (document.getElementById("CheckPointOP_" + x).checked == true) {
          statusFlag = "1";
        } else if (
          document.getElementById("CheckPointON_" + x).checked == true
        ) {
          statusFlag = "2";
        } else if (
          document.getElementById("CheckPointOI_" + x).checked == true
        ) {
          statusFlag = "3";
        } else if (
          document.getElementById("CheckPointNC_" + x).checked == true
        ) {
          statusFlag = "4";
        }
        ObsData.push({
          cls_ref: document.getElementById("ClauseRef_" + x).value,
          obs: document.getElementById("Observation_" + x).value,
          obs_status: statusFlag,
        });
      }
    }

    setLoading(true); // Set loading state to true when submitting

    let objData = {
      json_type: "auditor obs submit",
      audit_id: a_id,
      data: ObsData,
      branch: branch,
      dept: dept,
    };
    console.log(objData);

    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/schdule__audit",
        JSON.stringify(objData),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);
        if (JSON.parse(response.data).json_sts === "1") {
          alert("Submitted Successfully.");
        } else if (JSON.parse(response.data).json_sts === "2") {
          alert(JSON.parse(response.data).error_msg);
        } else {
          alert(JSON.parse(response.data).error_msg);
        }
      })
      .finally(() => {
        // Ensure that the loading state is set to false only after 5 seconds
        setTimeout(() => {
          setLoading(false);
          props.handleclose(); // Close modal after loading state is set to false
        }, 2000);
      });

    let userObj = JSON.stringify(objData);
    console.log(userObj);
  };

  const handleDeleteRow = (id) => {
    const updatedData = showtablecell.filter((row) => row.id !== id);
    setTablecell(updatedData);
  };
  useEffect(() => {
    setTablecell(addData);
  }, []);
  return (
    <React.Fragment>
      <div>
        {loading && <LoadingProgress />}

        <Grid
          item
          xs={12}
          md={12}
          lg={12}
          style={{
            marginTop: "0rem",
            marginRight: "1.3rem",
            marginLeft: "1.3rem",
            height: "fit-content",
          }}
        >
          <Paper elevation={4} sx={{ backgroundColor: "rgb(38, 80, 115)" }}>
            <Typography
              sx={{
                fontSize: "1.8rem",
                fontFamily: "Times New Roman ",
                textAlign: "center",
                color: "#FFFFFF",
                letterSpacing: 3,
              }}
            >
              Auditor Observation
            </Typography>
          </Paper>
        </Grid>

        <Grid
          item
          xs={12}
          md={12}
          lg={12}
          style={{
            marginTop: "1rem",
            marginLeft: "1.3rem",
            marginRight: "1.3rem",
            height: "auto",
          }}
        >
          <Table>
            <TableRow
              style={{
                borderBottom: "2px solid #000000",
                borderTop: "2px solid #000000",
                margin: "0rem!important",
                padding: "0rem!important",
              }}
            >
              <TableCell
                align="center"
                style={{
                  width: "15%",
                  backgroundColor: "#003366",
                  fontSize: "1.5rem",
                  fontFamily: "Times New Roman",
                  color: "#FFFFFF",

                  borderBottom: "2px solid #FFFFFF",
                }}
              >
                Audit No
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  width: "35%",
                  backgroundColor: "#FAF9F6",
                  fontSize: "1.5rem",
                  fontFamily: "Times New Roman",
                  color: "#000000",
                  textAlign: "center",
                  borderBottom: "2px solid #000000",
                  paddingRight: "3%",
                }}
              >
                {rows.audit_id}
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  width: "15%",
                  backgroundColor: "#003366",
                  fontSize: "1.5rem",
                  fontFamily: "Times New Roman",
                  color: "#FFFFFF",
                  borderBottom: "2px solid #FFFFFF",
                }}
              >
                Auditor
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  width: "35%",
                  backgroundColor: "#FAF9F6",
                  fontSize: "1.35rem",
                  fontFamily: "Times New Roman",
                  color: "#000000",
                  textAlign: "center",
                  borderBottom: "2px solid #000000",
                }}
              >
                {rows.auditor_name}
              </TableCell>
            </TableRow>
            <TableRow
              style={{
                borderBottom: "2px solid #000000",
                borderTop: "2px solid #000000",
              }}
            >
              <TableCell
                style={{
                  width: "15%",
                  backgroundColor: "#003366",
                  fontSize: "1.5rem",
                  fontFamily: "Times New Roman",
                  color: "#FFFFFF",
                  textAlign: "center",
                  borderBottom: "2px solid #FFFFFF",
                }}
              >
                Branch & Depart.
              </TableCell>
              <TableCell
                sx={{
                  width: "35%",
                  backgroundColor: "#FAF9F6",
                  fontSize: "1.4rem",
                  fontFamily: "Times New Roman",
                  color: "#000000",
                  textAlign: "center",
                  borderBottom: "2px solid #000000",

                  paddingRight: "3%",
                }}
              >
                {rows.branch + " & " + rows.dept}
              </TableCell>
              <TableCell
                sx={{
                  width: "15%",
                  backgroundColor: "#003366",
                  fontSize: "1.5rem",
                  fontFamily: "Times New Roman",
                  color: "#FFFFFF",
                  textAlign: "center",
                  padding: "0.5rem",
                  borderBottom: "2px solid #FFFFFF",
                }}
              >
                Auditee
              </TableCell>
              <TableCell
                sx={{
                  width: "35%",
                  backgroundColor: "#FAF9F6",
                  fontSize: "1.35rem",
                  fontFamily: "Times New Roman",
                  color: "#000000",
                  textAlign: "center",
                  borderBottom: "2px solid #000000",
                  padding: "0.5rem",
                }}
              >
                {rows.auditee_name}
              </TableCell>
            </TableRow>
            <TableRow
              style={{
                borderBottom: "2px solid #000000",
                borderTop: "2px solid #000000",
              }}
            >
              <TableCell
                style={{
                  width: "15%",
                  backgroundColor: "#003366",
                  fontSize: "1.5rem",
                  fontFamily: "Times New Roman",
                  color: "#FFFFFF",
                  textAlign: "center",
                  padding: "0.5rem",

                  borderBottom: "2px solid #000000",
                }}
              >
                Date
              </TableCell>
              <TableCell
                sx={{
                  width: "35%",
                  backgroundColor: "#FAF9F6",
                  fontSize: "1.4rem",
                  fontFamily: "Times New Roman",
                  color: "#000000",
                  textAlign: "center",
                  borderBottom: "2px solid #000000",
                  padding: "0.5rem",
                  paddingRight: "3%",
                }}
              >
                {rows.date}
              </TableCell>
              <TableCell
                sx={{
                  width: "15%",
                  backgroundColor: "#FAF9F6",
                  fontSize: "1.5rem",
                  fontFamily: "Times New Roman",
                  color: "#000000",
                  textAlign: "center",
                  padding: "0.5rem",
                  borderBottom: "2px solid #000000",
                  backgroundColor: "#003366",
                }}
              ></TableCell>
              <TableCell
                sx={{
                  width: "30%",
                  backgroundColor: "#FAF9F6",
                  fontSize: "1.5rem",
                  fontFamily: "Times New Roman",
                  color: "#000000",
                  textAlign: "right",
                  borderBottom: "2px solid #000000",
                  padding: "0.5rem",
                }}
              >
                <div style={{ width: "100%" }}>
                  <a
                    title="Click to download pdf"
                    href="https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/auditReportDownload"
                    download="ISO-9001 standard.pdf"
                    style={{ width: "50%", float: "left" }}
                  >
                    View ISO-9001 standard
                  </a>
                  <Button
                    variant="outlined"
                    color="primary"
                    onClick={handleAddRow}
                    sx={{
                      backgroundColor: "#003366",
                      color: "white",
                      width: "20%",
                      "&:hover": {
                        backgroundColor: "rgb(0, 51, 102,0.2)",
                      },
                    }}
                  >
                    Add Row
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          </Table>
        </Grid>

        <Grid
          item
          xs={12}
          md={12}
          lg={12}
          style={{
            marginTop: "3rem",
            marginLeft: "1.3rem",
            marginRight: "1.3rem",
          }}
        >
          <TableContainer>
            <Table sx={{ width: "100%" }}>
              <TableHead>
                <TableRow>
                  <TableCell
                    rowSpan={2}
                    style={{
                      width: "10%",
                      backgroundColor: "#003366",
                      fontSize: "1.7rem",
                      fontFamily: "Times New Roman",
                      color: "#FFFFFF",
                      textAlign: "center",
                      borderRight: "2px solid #ffffff",
                      padding: "0.5rem",
                    }}
                  >
                    Clause Ref
                  </TableCell>
                  <TableCell
                    rowSpan={2}
                    style={{
                      width: "70%",
                      backgroundColor: "#003366",
                      fontSize: "1.7rem",
                      fontFamily: "Times New Roman",
                      color: "#FFFFFF",
                      textAlign: "center",
                      borderRight: "2px solid #ffffff",
                      padding: "0.5rem",
                    }}
                  >
                    Observation
                  </TableCell>
                  <TableCell
                    colSpan={4}
                    style={{
                      width: "20%",
                      backgroundColor: "#003366",
                      fontSize: "1.7rem",
                      fontFamily: "Times New Roman",
                      textAlign: "center",
                      color: "#FFFFFF",
                      padding: "0.5rem",
                      borderRight: "2px solid #ffffff",
                    }}
                  >
                    Status
                  </TableCell>
                  <TableCell
                    rowSpan={2}
                    style={{
                      width: "20%",
                      backgroundColor: "#003366",
                      fontSize: "1.3rem",
                      fontFamily: "Times New Roman",
                      textAlign: "center",
                      color: "#FFFFFF",
                      padding: "0.5rem",
                    }}
                  >
                    Action
                  </TableCell>
                </TableRow>
                <TableRow
                  style={{
                    backgroundColor: "#003366",
                  }}
                >
                  <TableCell
                    style={{
                      borderBottom: "none",
                      color: "#FFFFFF",
                      fontSize: "1.5rem",
                      textAlign: "center",
                      borderRight: "2px solid #ffffff",
                      padding: "0.5rem",
                    }}
                  >
                    O+
                  </TableCell>
                  <TableCell
                    style={{
                      borderBottom: "none",
                      color: "#FFFFFF",
                      fontSize: "1.5rem",
                      textAlign: "center",
                      borderRight: "2px solid #ffffff",
                      padding: "0.5rem",
                    }}
                  >
                    O-
                  </TableCell>
                  <TableCell
                    style={{
                      borderBottom: "none",
                      color: "#FFFFFF",
                      fontSize: "1.5rem",
                      textAlign: "center",
                      borderRight: "2px solid #ffffff",
                      padding: "0.5rem",
                    }}
                  >
                    OI
                  </TableCell>
                  <TableCell
                    style={{
                      borderBottom: "none",
                      color: "#FFFFFF",
                      fontSize: "1.5rem",
                      textAlign: "center",
                      padding: "0.5rem",
                      borderRight: "2px solid #ffffff",
                    }}
                  >
                    NC
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {showtablecell &&
                  showtablecell.map((row, id) => {
                    return (
                      <TableRow key={row.id}>
                        <TableCell
                          style={{ fontSize: "1.4rem", textAlign: "center" }}
                        >
                          <input
                            type="text"
                            id={"ClauseRef_" + id}
                            style={{
                              border: "none",
                              fontSize: "1.3rem",
                              outline: "none",
                              borderBottom: "none",
                            }}
                            placeholder="Type here......."
                            defaultValue={row.clas_ref}
                            onInput={(event) => {
                              const inputValue = event.target.value;
                              const restrictedChars = ["'", '"', "`"];

                              if (
                                restrictedChars.some((char) =>
                                  inputValue.includes(char)
                                )
                              ) {
                                event.target.value = inputValue.replace(
                                  /[\'\"\`]/g,
                                  ""
                                );
                              }
                            }}
                          ></input>
                        </TableCell>
                        <TableCell
                          style={{ fontSize: "1.4rem", textAlign: "center" }}
                        >
                          <TextField
                            id={"Observation_" + id}
                            multiline
                            fullWidth
                            rows={4} // Adjust the number of rows as needed
                            variant="standard"
                            placeholder="Type here......."
                            defaultValue={row.obs}
                            inputProps={{
                              style: {
                                fontSize: "1rem",
                              },
                            }}
                            InputProps={{ disableUnderline: "true" }}
                            onChange={(event) => {
                              const inputValue = event.target.value;
                              const restrictedChars = ["'", '"', "`"];

                              if (
                                restrictedChars.some((char) =>
                                  inputValue.includes(char)
                                )
                              ) {
                                event.target.value = inputValue.replace(
                                  /[\'\"\`]/g,
                                  ""
                                );
                              }
                            }}
                          />
                        </TableCell>

                        <TableCell style={{ textAlign: "center" }}>
                          {row.status == "O+" ? (
                            <input
                              id={"CheckPointOP_" + id}
                              type="radio"
                              style={{ width: "1.5rem", height: "1.5rem" }}
                              name={"AuditorObs" + id}
                              defaultChecked={true}
                            ></input>
                          ) : (
                            <input
                              id={"CheckPointOP_" + id}
                              type="radio"
                              style={{ width: "1.5rem", height: "1.5rem" }}
                              name={"AuditorObs" + id}
                            ></input>
                          )}
                        </TableCell>
                        <TableCell style={{ textAlign: "center" }}>
                          {row.status == "O-" ? (
                            <input
                              id={"CheckPointON_" + id}
                              type="radio"
                              style={{ width: "1.5rem", height: "1.5rem" }}
                              name={"AuditorObs" + id}
                              defaultChecked={true}
                            ></input>
                          ) : (
                            <input
                              id={"CheckPointON_" + id}
                              type="radio"
                              style={{ width: "1.5rem", height: "1.5rem" }}
                              name={"AuditorObs" + id}
                            ></input>
                          )}
                        </TableCell>
                        <TableCell style={{ textAlign: "center" }}>
                          {row.status == "OI" ? (
                            <input
                              id={"CheckPointOI_" + id}
                              type="radio"
                              style={{ width: "1.5rem", height: "1.5rem" }}
                              name={"AuditorObs" + id}
                              defaultChecked={true}
                            ></input>
                          ) : (
                            <input
                              id={"CheckPointOI_" + id}
                              type="radio"
                              style={{ width: "1.5rem", height: "1.5rem" }}
                              name={"AuditorObs" + id}
                            ></input>
                          )}
                        </TableCell>
                        <TableCell style={{ textAlign: "center" }}>
                          {row.status == "NC" ? (
                            <input
                              id={"CheckPointNC_" + id}
                              type="radio"
                              style={{ width: "1.5rem", height: "1.5rem" }}
                              name={"AuditorObs" + id}
                              defaultChecked={true}
                            ></input>
                          ) : (
                            <input
                              id={"CheckPointNC_" + id}
                              type="radio"
                              style={{ width: "1.5rem", height: "1.5rem" }}
                              name={"AuditorObs" + id}
                            ></input>
                          )}
                        </TableCell>
                        <TableCell>
                          <IconButton
                            sx={{ color: "red" }}
                            onClick={() => handleDeleteRow(row.id)}
                            aria-label="delete"
                          >
                            <DeleteIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    );
                  })}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>

        <Grid
          container
          item
          xs={12}
          md={12}
          lg={12}
          justifyContent="center"
          direction="row"
          style={{ paddingTop: "2rem" }}
        >
          {/* <Grid
          item
          xs={1}
          style={{
            backgroundColor: "#003366",
            justifyContent: "center",
            textAlign: "center",
            borderRadius: "5px",
          }}
        >
          <Button
            sx={{
              color: "#FFFFFF",
              height: 50,
              width: "100%",
              "&:hover": {
                backgroundColor: `${themes.bgColor.hover}`,
              },
            }}
          >
            Edit
          </Button>
        </Grid> */}
          <Grid
            item
            xs={1}
            style={{
              backgroundColor: "#003366",
              justifyContent: "center",
              textAlign: "center",
              borderRadius: "5px",
              marginLeft: "2rem",
            }}
          >
            <Button
              sx={{
                color: "#FFFFFF",
                height: 50,
                width: "100%",
                "&:hover": {
                  backgroundColor: `${themes.bgColor.hover}`,
                },
              }}
              onClick={(e) => {
                saveAuditorObs(rows.audit_id, rows.branch, rows.dept);
              }}
            >
              Save
            </Button>
          </Grid>
          <Grid
            item
            xs={1}
            style={{
              backgroundColor: "#003366",
              justifyContent: "center",
              textAlign: "center",
              borderRadius: "5px",
              marginLeft: "2rem",
            }}
          >
            <Button
              sx={{
                color: "#FFFFFF",
                height: 50,
                width: "100%",
                "&:hover": {
                  backgroundColor: `${themes.bgColor.hover}`,
                },
              }}
              onClick={(e) => {
                submitAuditorObs(rows.audit_id, rows.branch, rows.dept);
              }}
            >
              Submit
            </Button>
          </Grid>
        </Grid>
      </div>
    </React.Fragment>
  );
};

export default AuditeeDetails;
