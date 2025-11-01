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
} from "@mui/material";
import React from "react";
import { GridPaper2, GridPaper4 } from "../Styles/Styles";
import AuditNavBar from "../Containers/AuditNavBar";

const NCreports = () => {
  return (
    <React.Fragment>
      <Grid
        item
        xs={12}
        style={{
          marginTop: "2rem",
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
          marginTop: "1rem",
          marginLeft: "1.3rem",
          marginRight: "1.3rem",
        }}
      >
        <Table>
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
              }}
            >
              012536
            </TableCell>
            <TableCell
              sx={{
                width: "15%",
                backgroundColor: "#003366",
                fontSize: "1.5rem",
                fontFamily: "Times New Roman",
                color: "#FFFFFF",
                textAlign: "center",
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
              }}
            >
              Vinoth
            </TableCell>
          </TableRow>
        </Table>
      </Grid>
      <Grid
        item
        xs={12}
        style={{
          marginTop: "0.5rem",
          marginLeft: "1.3rem",
          marginRight: "1.3rem",
        }}
      >
        <Table>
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
              }}
            >
              012536
            </TableCell>
            <TableCell
              sx={{
                width: "15%",
                backgroundColor: "#003366",
                fontSize: "1.5rem",
                fontFamily: "Times New Roman",
                color: "#FFFFFF",
                textAlign: "center",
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
              }}
            >
              Vinoth
            </TableCell>
          </TableRow>
        </Table>
      </Grid>
      <Grid
        item
        xs={12}
        style={{
          marginTop: "0.5rem",
          marginLeft: "1.3rem",
          marginRight: "1.3rem",
        }}
      >
        <Table>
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
              }}
            ></TableCell>
            <TableCell
              sx={{
                width: "15%",
                backgroundColor: "#003366",
                fontSize: "1.5rem",
                fontFamily: "Times New Roman",
                color: "#FFFFFF",
                textAlign: "center",
              }}
            ></TableCell>
            <TableCell
              sx={{
                width: "30%",
                backgroundColor: "#FAF9F6",
                fontSize: "1.5rem",
                fontFamily: "Times New Roman",
                color: "#000000",
                textAlign: "center",
                borderBottom: "2px solid #000000",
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
                  rowSpan={2}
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
                  rowSpan={2}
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
                  Details of Non Confirmity Observed
                </TableCell>
                <TableCell
                  colSpan={4}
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
              <TableRow
                style={{
                  backgroundColor: "#003366",
                }}
              >
                <TableCell
                  style={{
                    borderBottom: "none",
                    color: "#FFFFFF",
                    fontSize: "1.8rem",
                    textAlign: "center",
                    borderRight: "2px solid #ffffff",
                  }}
                >
                  O+
                </TableCell>
                <TableCell
                  style={{
                    borderBottom: "none",
                    color: "#FFFFFF",
                    fontSize: "1.8rem",
                    textAlign: "center",
                    borderRight: "2px solid #ffffff",
                  }}
                >
                  O-
                </TableCell>
                <TableCell
                  style={{
                    borderBottom: "none",
                    color: "#FFFFFF",
                    fontSize: "1.8rem",
                    textAlign: "center",
                    borderRight: "2px solid #ffffff",
                  }}
                >
                  OI
                </TableCell>
                <TableCell
                  style={{
                    borderBottom: "none",
                    color: "#FFFFFF",
                    fontSize: "1.8rem",
                    textAlign: "center",
                  }}
                >
                  NC
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow style={{ borderBottom: "1px solid #000000" }}>
                <TableCell
                  style={{
                    borderBottom: "none",
                    color: "#000000",
                    fontSize: "1.6rem",
                    textAlign: "center",
                    borderRight: "2px solid #000000",
                  }}
                >
                  0000
                </TableCell>
                <TableCell
                  style={{
                    borderBottom: "none",
                    color: "#000000",
                    fontSize: "1.6rem",
                    textAlign: "center",
                    borderRight: "2px solid #000000",
                  }}
                >
                  0000
                </TableCell>
                <TableCell
                  style={{
                    borderBottom: "none",
                    color: "#000000",
                    fontSize: "1.6rem",
                    textAlign: "center",
                    borderRight: "2px solid #000000",
                  }}
                >
                  0000
                </TableCell>
                <TableCell
                  style={{
                    borderBottom: "none",
                    color: "#000000",
                    fontSize: "1.6rem",
                    textAlign: "center",
                    borderRight: "2px solid #000000",
                  }}
                >
                  0000
                </TableCell>

                <TableCell
                  style={{
                    borderBottom: "none",
                    color: "#000000",
                    fontSize: "1.6rem",
                    textAlign: "center",
                    borderRight: "2px solid #000000",
                  }}
                >
                  0000
                </TableCell>
                <TableCell
                  style={{
                    borderBottom: "none",
                    color: "#000000",
                    fontSize: "1.6rem",
                    textAlign: "center",
                    borderRight: "2px solid #000000",
                  }}
                >
                  0000
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>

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
          <GridPaper4>Root Cause</GridPaper4>
          <Paper>
            <Box
              sx={{
                width: "100%",
                height: 350,
                borderRight: "2px solid #003366",
                borderBottom: "2px solid #003366",
                borderLeft: "2px solid #003366",
              }}
            ></Box>
          </Paper>
        </Grid>

        <Grid item xs={4}>
          <GridPaper4>corrections</GridPaper4>
          <Paper>
            <Box
              sx={{
                width: "100%",
                height: 350,
                borderRight: "2px solid #003366",
                borderBottom: "2px solid #003366",
              }}
            ></Box>
          </Paper>
        </Grid>
        <Grid item xs={4}>
          <GridPaper4>corrective Action To Be Taken</GridPaper4>
          <Paper>
            <Box
              sx={{
                width: "100%",
                height: 350,
                borderRight: "2px solid #003366",
                borderBottom: "2px solid #003366",
              }}
            ></Box>
          </Paper>
          <Box></Box>
        </Grid>
      </Grid>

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
              height: 300,
              borderRight: "2px solid #003366",
              borderBottom: "2px solid #003366",
              borderLeft: "2px solid #003366",
            }}
          ></Box>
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

export default NCreports;
