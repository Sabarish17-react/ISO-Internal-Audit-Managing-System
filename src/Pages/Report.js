import {
  Box,
  Button,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import React from "react";
import { GridPaper2, GridPaper4 } from "../Styles/Styles";

const Report = (props) => {
  const rowsData = props.data;
  const data = props.data2;
  console.log(data);
  return (
    <React.Fragment>
      <Grid
        item
        xs={12}
        style={{
          marginRight: "1.3rem",
          marginLeft: "1.3rem",
          height: "fit-content",
        }}
      >
        <GridPaper2>Auditee Observation</GridPaper2>
      </Grid>

      <Grid
        item
        xs={12}
        style={{
          marginTop: "0.5rem",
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
              style={{
                width: "15%",
                backgroundColor: "#003366",
                fontSize: "1.5rem",
                fontFamily: "Times New Roman",
                color: "#FFFFFF",
                textAlign: "left",
                padding: "0.5rem",
                borderBottom: "2px solid #000000",
              }}
            >
              Audit No
            </TableCell>
            <TableCell
              sx={{
                width: "35%",
                backgroundColor: "#FAF9F6",
                fontSize: "1.5rem",
                fontFamily: "Times New Roman",
                color: "#000000",
                textAlign: "center",
                borderBottom: "2px solid #000000",
                padding: "0.5rem",
                paddingRight: "3%",
              }}
            >
              {props.data.audit_id}
            </TableCell>
            <TableCell
              sx={{
                width: "15%",
                backgroundColor: "#003366",
                fontSize: "1.5rem",
                fontFamily: "Times New Roman",
                color: "#FFFFFF",
                textAlign: "left",
                padding: "0.5rem",
                borderBottom: "2px solid #000000",
              }}
            >
              Auditor
            </TableCell>
            <TableCell
              sx={{
                width: "30%",
                backgroundColor: "#FAF9F6",
                fontSize: "1.5rem",
                fontFamily: "Times New Roman",
                color: "#000000",
                textAlign: "center",
                borderBottom: "2px solid #000000",
                padding: "0.5rem",
              }}
            >
              {" "}
              {props.data.auditor_name}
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
                textAlign: "left",
                padding: "0.5rem",
                borderBottom: "2px solid #000000",
              }}
            >
              Branch & Depart.
            </TableCell>
            <TableCell
              sx={{
                width: "35%",
                backgroundColor: "#FAF9F6",
                fontSize: "1.5rem",
                fontFamily: "Times New Roman",
                color: "#000000",
                textAlign: "center",
                borderBottom: "2px solid #000000",
                padding: "0.5rem",
                paddingRight: "3%",
              }}
            >
              {props.data.branch}
            </TableCell>
            <TableCell
              sx={{
                width: "15%",
                backgroundColor: "#003366",
                fontSize: "1.5rem",
                fontFamily: "Times New Roman",
                color: "#FFFFFF",
                textAlign: "left",
                padding: "0.5rem",
                borderBottom: "2px solid #000000",
              }}
            >
              Auditee
            </TableCell>
            <TableCell
              sx={{
                width: "30%",
                backgroundColor: "#FAF9F6",
                fontSize: "1.5rem",
                fontFamily: "Times New Roman",
                color: "#000000",
                textAlign: "center",
                borderBottom: "2px solid #000000",
                padding: "0.5rem",
              }}
            >
              {props.data.auditee_name}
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
                textAlign: "left",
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
                fontSize: "1.5rem",
                fontFamily: "Times New Roman",
                color: "#000000",
                textAlign: "center",
                borderBottom: "2px solid #000000",
                padding: "0.5rem",
                paddingRight: "3%",
              }}
            >
              {props.data.date}
            </TableCell>
            <TableCell
              sx={{
                width: "15%",
                backgroundColor: "#003366",
                fontSize: "1.5rem",
                fontFamily: "Times New Roman",
                color: "#000000",
                textAlign: "center",
                padding: "0.5rem",
                borderBottom: "2px solid #000000",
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
            ></TableCell>
          </TableRow>
        </Table>
      </Grid>
      <Grid
        item
        xs={12}
        style={{
          marginTop: "1rem",
          marginLeft: "1.3rem",
          marginRight: "1.3rem",
        }}
      >
        <TableContainer>
          <Table sx={{ width: "100%" }}>
            <TableHead>
              <TableRow>
                <TableCell
                  style={{
                    width: "30%",
                    backgroundColor: "#003366",
                    fontSize: "1.8rem",
                    fontFamily: "Times New Roman",
                    color: "#FFFFFF",
                    textAlign: "center",
                    borderRight: "2px solid #ffffff",
                  }}
                >
                  clause Ref
                </TableCell>
                <TableCell
                  style={{
                    width: "30%",
                    backgroundColor: "#003366",
                    fontSize: "1.8rem",
                    fontFamily: "Times New Roman",
                    color: "#FFFFFF",
                    textAlign: "center",
                    borderRight: "2px solid #ffffff",
                  }}
                >
                  Observation
                </TableCell>
                <TableCell
                  style={{
                    width: "40%",
                    backgroundColor: "#003366",
                    fontSize: "1.8rem",
                    fontFamily: "Times New Roman",
                    textAlign: "center",
                    color: "#FFFFFF",
                  }}
                >
                  Status
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              <TableRow>
                <TableCell
                  style={{
                    textAlign: "center",
                    width: "10%",
                    fontSize: "1.3rem",
                    fontFamily: "Times New Roman",
                    padding: "8px",
                    borderBottom: "2px solid #000000",
                    borderRight: "2px solid #000000",
                  }}
                >
                  {rowsData.clas_ref}
                </TableCell>

                <TableCell
                  style={{
                    textAlign: "center",
                    width: "10%",
                    fontSize: "1.3rem",
                    fontFamily: "Times New Roman",
                    padding: "8px",
                    borderBottom: "2px solid #000000",
                    borderRight: "2px solid #000000",
                  }}
                >
                  {rowsData.obs}
                </TableCell>
                <TableCell
                  style={{
                    textAlign: "center",
                    width: "10%",
                    fontSize: "1.3rem",
                    fontFamily: "Times New Roman",
                    padding: "8px",
                    borderBottom: "2px solid #000000",
                    borderRight: "2px solid #000000",
                  }}
                >
                  {rowsData.status}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>

      {data &&
        data.map((item, key) => {
          return (
            <Grid
              container
              item
              xs={12}
              justifyContent="center"
              direction="row"
              style={{
                marginTop: "1rem",
                paddingRight: "1.3rem",
                paddingLeft: "1.3rem",
              }}
            >
              <Grid item xs={4}>
                <GridPaper4 sx={{ borderRight: "1px solid #FFFFFF" }}>
                  Root Cause
                </GridPaper4>
                <Paper>
                  <Box
                    sx={{
                      width: "100%",
                      height: "fit-content",
                      borderRight: "2px solid #003366",
                      borderBottom: "2px solid #003366",
                      borderLeft: "2px solid #003366",
                    }}
                  >
                    <TextField
                      InputProps={{
                        disableUnderline: true,
                      }}
                      inputProps={{
                        sx: {
                          fontSize: "1.2rem",
                          lineHeight: 1.5,
                        },
                      }}
                      variant="standard"
                      // placeholder="Type something..."
                      defaultValue={
                        item.root_cls.length === 0
                          ? "Type Something..."
                          : item.root_cls
                      }
                      id="multiLine1"
                      multiline
                      // maxRows={4}
                      sx={{ width: "80%", margin: "5px 3rem" }}
                    />
                  </Box>
                </Paper>
              </Grid>

              <Grid item xs={4} sx={{ borderRight: "1px solid #FFFFFF" }}>
                <GridPaper4>corrections</GridPaper4>
                <Paper>
                  <Box
                    sx={{
                      width: "100%",
                      height: "fit-content",
                      borderRight: "2px solid #003366",
                      borderBottom: "2px solid #003366",
                    }}
                  >
                    <TextField
                      InputProps={{
                        disableUnderline: true,
                      }}
                      inputProps={{
                        sx: {
                          fontSize: "1.2rem",
                          lineHeight: 1.5,
                        },
                      }}
                      variant="standard"
                      // placeholder="Type something..."
                      defaultValue={item.corr_action}
                      id="multiLine1"
                      multiline
                      sx={{ width: "80%", margin: "5px 3rem" }}
                    />
                  </Box>
                </Paper>
              </Grid>
              <Grid item xs={4} sx={{ borderRight: "1px solid #FFFFFF" }}>
                <GridPaper4>corrective Action To Be Taken</GridPaper4>
                <Paper>
                  <Box
                    sx={{
                      width: "100%",
                      height: "fit-content",
                      borderRight: "2px solid #003366",
                      borderBottom: "2px solid #003366",
                    }}
                  >
                    {" "}
                    <TextField
                      InputProps={{
                        disableUnderline: true,
                      }}
                      inputProps={{
                        sx: {
                          fontSize: "1.2rem",
                          lineHeight: 1.5,
                        },
                      }}
                      variant="standard"
                      // placeholder="Type something..."
                      defaultValue={item.per_corr_action}
                      id="multiLine1"
                      multiline
                      // maxRows={4}
                      sx={{ width: "80%", margin: "5px 3rem" }}
                    />
                  </Box>
                </Paper>
                <Box></Box>
              </Grid>
            </Grid>
          );
        })}

      <Grid
        item
        xs={12}
        justifyContent="center"
        style={{
          marginTop: "1rem",
          paddingRight: "1.3rem",
          paddingLeft: "1.3rem",
        }}
      >
        <GridPaper4>
          {" "}
          Permanent Corrective Action to avoid recurrence
        </GridPaper4>

        <Paper>
          <Box
            sx={{
              width: "100%",
              height: "fit-content",
              borderRight: "2px solid #003366",
              borderBottom: "2px solid #003366",
              borderLeft: "2px solid #003366",
            }}
          >
            <TextField
              InputProps={{
                disableUnderline: true,
              }}
              inputProps={{
                sx: {
                  fontSize: "1.2rem",
                  lineHeight: 1.5,
                },
              }}
              variant="standard"
              placeholder="Type something..."
              id="multiLine1"
              multiline
              // maxRows={4}
              sx={{ width: "80%", margin: "5px 20rem" }}
            />
          </Box>
        </Paper>
      </Grid>

      <Grid
        container
        item
        xs={12}
        justifyContent="center"
        direction="row"
        style={{ marginTop: "3rem" }}
      >
        <Grid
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
            }}
          >
            Edit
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
            }}
          >
            Submits
          </Button>
        </Grid>
      </Grid>
    </React.Fragment>
  );
};

export default Report;
