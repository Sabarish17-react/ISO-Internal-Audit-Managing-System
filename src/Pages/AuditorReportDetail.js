import {
  TableCell,
  Table,
  TableContainer,
  TableBody,
  TableRow,
  TableHead,
  Modal,
  Box,
  IconButton,
  Typography,
  Tooltip,
} from "@mui/material";
import axios from "axios";
import { useState } from "react";
import {
  AuditorDetail,
  AuditorDetailButton,
  AuditorHeading,
  StyledTableCell,
  TotalsubmitButton,
} from "../Styles/Styles";
import { Icon } from "@iconify/react";
import { themes } from "../Themes/theme";
import { Button, Grid, Paper, TextField } from "@mui/material";
import React from "react";
import { GridPaper2, GridPaper4 } from "../Styles/Styles";
import CloseIcon from "@mui/icons-material/Close";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import DownloadForOfflineRoundedIcon from "@mui/icons-material/DownloadForOfflineRounded";
import dayjs from "dayjs";
import InfoIcon from "@mui/icons-material/Info";
import LoadingProgress from "./LoadingProgress";

const corrData = [
  { label: "Root Cause", align: "center" },
  { label: "Correction", align: "center" },
  { label: "Corrective action to be taken", align: "center" },
  { label: "Permanent corrective action to avoid recurrence", align: "center" },
];

const ColumnsData = [
  { label: "Clause Ref ", align: "center", width: "10%" },
  { label: "Observation", align: "center", width: "70%" },
  { label: "Status", align: "center", width: "10%" },
  { label: "Info", align: "center", width: "5%" },
  { label: "Reports", align: "center", width: "5%" },
];

const style = {
  // position: 'fixed',
  // transform: 'translate(10px,10px)',
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "98%",
  height: "100%",
  bgcolor: "background.paper",
  border: "2px solid #FFFFFF",
  boxShadow: 24,
  p: 3,
};

const styleIcon = {
  top: 3,
  right: 3,
  position: "fixed",
  color: "red",
};
const Stylepdf = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "50%",
  height: "50%",
  bgcolor: "background.paper",
  borderRadius: "5px",
  boxShadow: 24,
};
const pdfcloseStyle = {
  top: 3,
  right: 3,
  position: "fixed",
  color: "red",
};

const AuditorReportDetail = (props) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [detailRootCause, setDetailRootCause] = useState([]);
  const [obsID, setobsID] = useState("");
  const [submitModalopen, setSubmitModalopen] = useState(false);
  const [opendownloadpdf, setOpendownloadpdf] = useState(false);
  const [pdffileName, setPdfFileName] = useState([]);
  const [tablerows, setTableRows] = useState({});
  const [obsIdIcon, setobsIDIcon] = useState("");

  const [openTableModal, setOpenTableModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const closeModaldtetailTable = () => {
    setOpenTableModal(false);
  };

  const handleInfoIcon = (obsid, auditId, branch, dept) => {
    setOpenTableModal(true);
    setobsIDIcon(obsid);

    const url =
      "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters";

    const params = {
      json_type: "get mr report",
      obs_id: obsid,
      audit_id: auditId,
      branch: branch,
      dept: dept,
    };
    console.log(params);
    axios
      .post(url, params, {
        headers: {
          "Content-Type": "application/text",
        },
      })
      .then((response) => {
        console.log(response.data);
        const tableData = JSON.parse(response.data);
        console.log(tableData);
        setTableRows(tableData);
        console.log(tableData.root_cls);
      });
  };

  const handleClosedownloadPdf = () => {
    setOpendownloadpdf(false);
  };
  const handleOpenPreviewIcon = (auditId, branch, dept) => {
    setOpendownloadpdf(true);
    const pdfPayload = {
      json_type: "get filename",
      obs_id: obsIdIcon,
      audit_id: auditId,
      branch: branch,
      dept: dept,
    };
    console.log(pdfPayload);
    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
        JSON.stringify(pdfPayload),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);
        let pdfFilename = JSON.parse(response.data).data.map((item) => ({
          file: item.file,
          name: item.name,
        }));
        setPdfFileName(pdfFilename);
        console.log(pdfFilename);
      });
  };

  const handleOpenPreview = (auditId, branch, dept) => {
    setOpendownloadpdf(true);
    const pdfPayload = {
      json_type: "get filename",
      obs_id: obsID,
      audit_id: auditId,
      branch: branch,
      dept: dept,
    };
    console.log(pdfPayload);
    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
        JSON.stringify(pdfPayload),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);
        let pdfFilename = JSON.parse(response.data).data.map((item) => ({
          file: item.file,
          name: item.name,
        }));
        setPdfFileName(pdfFilename);
        console.log(pdfFilename);
      });
  };

  const handlePdfDownload = (filename, name) => {
    const year = dayjs(props.year).format("YYYY");
    const apiUrl = `https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/auditFileDownload/${year}/${filename}/${name}`;

    axios
      .get(apiUrl, { responseType: "blob" })
      .then((response) => {
        // Create a URL for the blob data
        const blobUrl = window.URL.createObjectURL(new Blob([response.data]));

        // Create a temporary <a> element
        const a = document.createElement("a");
        a.href = blobUrl;
        a.download = name;

        // Trigger a click event to start the download
        document.body.appendChild(a);
        a.click();

        // Clean up
        document.body.removeChild(a);
        window.URL.revokeObjectURL(blobUrl);
      })
      .catch((error) => {
        console.error("Error downloading file:", error);
      });
  };

  const handleReportDetails = (obs_id, audit_id, branch, dept) => {
    setDetailRootCause([]);
    setobsID(obs_id);

    const rootDetails = {
      json_type: "get action report",
      audit_id: audit_id,
      obs_id: obs_id,
      branch: branch,
      dept: dept,
    };
    console.log(rootDetails);

    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
        JSON.stringify(rootDetails),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);
        let rootAuditorDetail = JSON.parse(response.data).data.map((item) => ({
          root_cls: item.root_cls,
          corr: item.corr,
          corr_action: item.corr_action,
          per_corr_action: item.per_corr_action,
        }));
        setDetailRootCause(rootAuditorDetail);
        setModalOpen(true);
      });
  };

  const closeModaldtetail = () => {
    setModalOpen(false);
  };

  const handleAccept = (audit_id, branch, dept) => {
    const Accept = {
      json_type: "auditor root submit",
      obs_id: obsID,
      audit_id: audit_id,
      branch: branch,
      dept: dept,
    };
    console.log(Accept);
    setLoading(true); // Set loading state to true when submitting
    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/schdule__audit",
        JSON.stringify(Accept),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);
        if (JSON.parse(response.data).json_sts === "1") {
          alert("Accepted successfully");

          setTimeout(() => {
            setLoading(false); // Set loading state to false after 5 seconds
            closeModaldtetail();
            props.auditorviewrefresh(props.year, props.audit_id);
          }, 2000);
        } else if (JSON.parse(response.data).json_sts === "0") {
          setLoading(false); // Set loading state to false if submission fails
          alert("Error at server");
        } else {
          setLoading(false); // Set loading state to false if submission fails
          alert(JSON.parse(response.data).error_msg);
        }
      })
      .catch((error) => {
        console.error("Error occurred:", error);
        setLoading(false); // Set loading state to false in case of error
        alert("An error occurred while submitting the form.");
      });
  };

  const handleTotalSubmit = (audit_id, branch, dept) => {
    const userObjTotsubmit = {
      json_type: "auditor final submit",
      branch: branch,
      dept: dept,
      audit_id: audit_id,
    };
    console.log(userObjTotsubmit);
    setLoading(true); // Set loading state to true when submitting
    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/schdule__audit",
        JSON.stringify(userObjTotsubmit),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);
        if (JSON.parse(response.data).json_sts === "1") {
          alert("Submitted Successfully.");
          setTimeout(() => {
            setLoading(false); // Set loading state to false after 5 seconds
            handleCloseSubmit();
            props.auditorviewrefresh(props.year, props.audit_id);
          }, 2000);
        } else if (JSON.parse(response.data).json_sts === "2") {
          setLoading(false); // Set loading state to false if submission fails
          alert(JSON.parse(response.data).error_msg);
        } else {
          setLoading(false); // Set loading state to false if submission fails
          alert(JSON.parse(response.data).error_msg);
        }
      })
      .catch((error) => {
        console.error("Error occurred:", error);
        setLoading(false); // Set loading state to false in case of error
        alert("An error occurred while submitting the form.");
      });
  };

  const handleOpenSubmit = () => {
    setSubmitModalopen(true);
  };
  const handleCloseSubmit = () => {
    setSubmitModalopen(false);
  };
  return (
    <div>
      {loading && <LoadingProgress />}
      <Modal
        open={openTableModal}
        style={{ marginTop: "1rem", overflow: "auto" }}
      >
        <Box sx={style}>
          <Grid
            item
            xs={12}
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
                  style={{
                    width: "15%",
                    backgroundColor: "#003366",
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    color: "#FFFFFF",
                    paddingLeft: "3rem !important",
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
                  }}
                >
                  {tablerows.length !== 0 ? tablerows.audit_id : ""}
                </TableCell>
                <TableCell
                  sx={{
                    width: "15%",
                    backgroundColor: "#003366",
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    color: "#FFFFFF",
                    // textAlign: "left",
                    padding: "0.5rem",
                    paddingLeft: "2.5rem",
                    borderBottom: "2px solid #000000",
                  }}
                >
                  Branch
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
                  {tablerows.length !== 0 ? tablerows.branch : ""}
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
                    paddingLeft: "3rem",
                    borderBottom: "2px solid #000000",
                  }}
                >
                  Department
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
                    paddingLeft: "2.5rem",
                    padding: "0.5rem",
                    paddingRight: "3%",
                  }}
                >
                  {" "}
                  {tablerows.length !== 0 ? tablerows.dept : ""}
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
                    paddingLeft: "2.5rem",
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
                  {tablerows.length !== 0 ? tablerows.auditee_name : ""}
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
                    paddingLeft: "3rem",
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
                  {tablerows.length !== 0 ? tablerows.date : ""}
                </TableCell>
                <TableCell
                  sx={{
                    width: "15%",
                    backgroundColor: "#003366",
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    color: "#FFFFFF",

                    padding: "0.5rem",
                    paddingLeft: "2.5rem",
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
                  {tablerows.length !== 0 ? tablerows.auditor_name : ""}
                </TableCell>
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
                        width: "20%",
                        backgroundColor: "#003366",
                        fontSize: "1.8rem",
                        fontFamily: "Times New Roman",
                        color: "#FFFFFF",
                        textAlign: "center",
                        borderRight: "2px solid #ffffff",
                        padding: 0,
                      }}
                    >
                      Clause Ref
                    </TableCell>
                    <TableCell
                      rowSpan={2}
                      style={{
                        width: "60%",
                        backgroundColor: "#003366",
                        fontSize: "1.8rem",
                        fontFamily: "Times New Roman",
                        color: "#FFFFFF",
                        textAlign: "center",
                        borderRight: "2px solid #ffffff",
                        padding: 0,
                      }}
                    >
                      Details of Non Confirmity Observed
                    </TableCell>
                    <TableCell
                      style={{
                        width: "10%",
                        backgroundColor: "#003366",
                        fontSize: "1.8rem",
                        fontFamily: "Times New Roman",
                        textAlign: "center",
                        color: "#FFFFFF",
                      }}
                    >
                      Status
                    </TableCell>
                    <TableCell
                      style={{
                        width: "10%",
                        backgroundColor: "#003366",
                        fontSize: "1.8rem",
                        fontFamily: "Times New Roman",
                        textAlign: "center",
                        color: "#FFFFFF",
                      }}
                    >
                      NC Status
                    </TableCell>
                    <TableCell
                      style={{
                        width: "10%",
                        backgroundColor: "#003366",
                        fontSize: "1.8rem",
                        fontFamily: "Times New Roman",
                        textAlign: "center",
                        color: "#FFFFFF",
                      }}
                    >
                      Reports
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow style={{ borderBottom: "1px solid #000000" }}>
                    <TableCell
                      style={{
                        borderBottom: "none",
                        color: "#000000",
                        fontSize: "1.4rem",
                        fontFamily: "Times New Roman",
                        textAlign: "left",
                        borderRight: "2px solid #000000",
                        borderLeft: "2px solid #000000",
                      }}
                    >
                      {tablerows.clas_ref}
                    </TableCell>
                    <TableCell
                      style={{
                        borderBottom: "none",
                        color: "#000000",
                        fontSize: "1.4rem",
                        textAlign: "center",
                        borderRight: "2px solid #000000",
                        fontFamily: "Times New Roman",
                      }}
                    >
                      {tablerows.obs}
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
                      {tablerows.status}
                    </TableCell>
                    <TableCell
                      style={{
                        borderBottom: "none",
                        color: "#000000",
                        fontSize: "1.6rem",
                        textAlign: "center",
                        borderRight: "2px solid #000000",
                        fontFamily: "Times New Roman",
                      }}
                    >
                      {tablerows.nc_sts}
                    </TableCell>
                    <TableCell
                      style={{
                        borderBottom: "none",
                        color: "#000000",
                        fontSize: "1.6rem",
                        textAlign: "center",
                        borderRight: "2px solid #000000",
                        fontFamily: "Times New Roman",
                      }}
                    >
                      <Grid>
                        <PictureAsPdfIcon
                          sx={{
                            color: "#003366",
                            borderRadius: "5px",
                            width: 35,
                            height: 35,
                            cursor: "pointer",
                            "&:hover": { color: "rgb(0, 51, 102, 0.5)" },
                          }}
                          onClick={(e) => {
                            handleOpenPreviewIcon(
                              props.audit_id,
                              props.branch,
                              props.dept
                            );
                          }}
                        />
                      </Grid>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
          <Grid style={{ marginTop: "1rem" }}>
            <Grid>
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
                <Grid item xs={12} sx={{ display: "flex" }}>
                  <GridPaper4 sx={{ borderRight: "1px solid #FFFFFF" }}>
                    Root Cause
                  </GridPaper4>
                  <GridPaper4 sx={{ borderRight: "1px solid #FFFFFF" }}>
                    Corrections
                  </GridPaper4>
                  <GridPaper4>Corrective Action To Be Taken</GridPaper4>
                </Grid>
                <Grid
                  item
                  xs={12}
                  sx={{
                    display: "flex",
                    height: "fit-content",
                    border: "2px solid #003366",
                    marginBottom: "1rem",
                  }}
                >
                  <Grid item xs={4}>
                    {" "}
                    <TextField
                      name="RootCals"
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
                      id="multiLine1"
                      multiline
                      // maxRows={4}
                      sx={{ width: "80%", margin: "5px 3rem" }}
                      value={tablerows.root_cls}
                    />
                  </Grid>
                  <Grid
                    item
                    xs={4}
                    sx={{
                      borderLeft: "1px solid #000000",
                      borderRight: "1px solid #000000",
                    }}
                  >
                    <TextField
                      name="Correct"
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
                      id="multiLine1"
                      multiline
                      sx={{ width: "80%", margin: "5px 3rem" }}
                      value={tablerows.corr}
                    />{" "}
                  </Grid>
                  <Grid item xs={4}>
                    {" "}
                    <TextField
                      name="CorrAction"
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
                      id="multiLine1"
                      multiline
                      // maxRows={4}
                      sx={{ width: "80%", margin: "5px 3rem" }}
                      value={tablerows.corr_action}
                    />
                  </Grid>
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
                      height: "fit-content",
                      borderRight: "2px solid #003366",
                      borderBottom: "2px solid #003366",
                      borderLeft: "2px solid #003366",
                    }}
                  >
                    <TextField
                      name="permCorr"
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
                      id="multiLine1"
                      multiline
                      // maxRows={4}
                      sx={{ width: "80%", margin: "5px 10rem 5px 12rem" }}
                      value={tablerows.per_corr_action}
                    />
                  </Box>
                </Paper>
              </Grid>
            </Grid>
          </Grid>
          <IconButton onClick={closeModaldtetailTable}>
            <CloseIcon fontSize="large" sx={styleIcon} />
          </IconButton>
        </Box>
      </Modal>

      <Modal open={opendownloadpdf}>
        <Box sx={Stylepdf}>
          <Grid
            item
            xs={12}
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 55,
              marginTop: "1rem",
              borderBottom: "2px solid #003366",
            }}
          >
            <Grid>
              <Typography
                sx={{ fontSize: "1.3rem", fontFamily: "Times New Roman" }}
              >
                Audit No - {props.audit_id}
              </Typography>
            </Grid>
            <Grid>
              <Typography
                sx={{ fontSize: "1.3rem", fontFamily: "Times New Roman" }}
              >
                Auditee - {props.auditee_name}
              </Typography>
            </Grid>
          </Grid>
          <Grid item xs={12}>
            <TableContainer
              style={{ marginTop: "1rem", height: 405, marginLeft: "3.5rem" }}
            >
              <Table
                stickyHeader
                style={{
                  width: "80%",
                  marginLeft: "4rem",
                }}
              >
                <TableHead>
                  <TableRow>
                    <TableCell
                      align="center"
                      style={{
                        width: "10%",
                        fontSize: "1.2rem",
                        backgroundColor: "#003366",
                        color: "#FFFFFF",
                        borderRight: "2px solid #FFFFFF",
                      }}
                    >
                      SI.No
                    </TableCell>
                    <TableCell
                      align="center"
                      style={{
                        width: "80%",
                        fontSize: "1.2rem",
                        backgroundColor: "#003366",
                        color: "#FFFFFF",
                        borderRight: "2px solid #FFFFFF",
                      }}
                    >
                      File Name
                    </TableCell>
                    <TableCell
                      align="center"
                      style={{
                        width: "10%",
                        fontSize: "1.2rem",
                        backgroundColor: "#003366",
                        color: "#FFFFFF",
                        borderRight: "2px solid #FFFFFF",
                      }}
                    >
                      Report
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {pdffileName &&
                    pdffileName.map((row, id) => {
                      const sno = Number(id + 1);
                      return (
                        <TableRow key={id}>
                          <TableCell
                            style={{
                              textAlign: "center",
                              width: "10%",
                              fontFamily: "Times New Roman",
                              fontSize: "1.3rem",
                              borderBottom: "1px solid #003366",
                              padding: "8px",
                              borderRight: "1px solid #003366",
                              borderLeft: "2px solid #003366",
                            }}
                          >
                            {sno}
                          </TableCell>
                          <TableCell
                            style={{
                              width: "80%",
                              fontFamily: "Times New Roman",
                              fontSize: "1.3rem",
                              borderBottom: "1px solid #003366",
                              padding: "8px",
                              paddingLeft: "2rem",
                              borderRight: "1px solid #003366",
                            }}
                          >
                            {row.name}
                          </TableCell>
                          <TableCell
                            align="center"
                            style={{
                              width: "10%",
                              fontFamily: "Times New Roman",
                              fontSize: "1.3rem",
                              borderBottom: "1px solid #003366",
                              padding: "8px",
                              borderRight: "1px solid #003366",
                            }}
                          >
                            <Tooltip title="Click to Download">
                              <IconButton
                                onClick={(e) =>
                                  handlePdfDownload(row.file, row.name)
                                }
                              >
                                <DownloadForOfflineRoundedIcon
                                  sx={{
                                    color: "#003366",
                                    width: "1.5em",
                                    height: "1.5em",
                                  }}
                                />
                              </IconButton>
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
          <IconButton>
            <CloseIcon style={pdfcloseStyle} onClick={handleClosedownloadPdf} />
          </IconButton>
        </Box>
      </Modal>

      <Modal
        open={submitModalopen}
        onClose={handleCloseSubmit}
        aria-labelledby="simple-modal-title"
        aria-describedby="simple-modal-description"
        modalprops={{
          disableScrollLock: true,
        }}
      >
        <div
          style={{
            top: "37.5%",
            left: "37.5%",
            position: "absolute",
            width: 460,
            backgroundColor: themes.palette.background.paper,
            border: "2px solid #003366",
            borderRadius: "5px",
            boxShadow: themes.shadows[5],
            padding: themes.spacing(2, 4, 3),
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div>
            <h2 id="simple-modal-title">Are you sure you want to submit?</h2>
          </div>
          <div
            id="simple-modal-description"
            style={{
              display: "flex",
              justifyContent: "space-evenly",
              width: "100%",
            }}
          >
            <Button
              style={{
                width: "4em",
                maxHeight: "2em",
                fontSize: "1.3rem",
                fontFamily: "Times New Roman",
                textTransform: "none",
                color: "white",
                border: "3px solid #003366",
                backgroundColor: "#003366",
                "&:hover": {
                  backgroundColor: "#FFFFFFF",
                  border: "none",
                },
              }}
              onClick={() => {
                handleTotalSubmit(props.audit_id, props.branch, props.dept);
              }}
            >
              Submit
            </Button>
            <Button
              style={{
                width: "4em",
                maxHeight: "2em",
                fontSize: "1.3rem",
                fontFamily: "Times New Roman",
                textTransform: "none",
                color: "white",
                border: "3px solid #003366",
                backgroundColor: "#003366",
                "&:hover": {
                  backgroundColor: "#FFFFFF",
                  border: "none",
                },
              }}
              onClick={handleCloseSubmit}
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        open={modalOpen}
        sx={{
          marginTop: "1rem",
          overflow: "auto",
          "& .MuiModal-backdrop": {
            // backgroundColor: "white",
            // backdropFilter: "10px",
          },
        }}
      >
        <Box sx={style} style={{ overflow: "auto" }}>
          <Grid
            item
            xs={12}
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
                  align="left"
                  style={{
                    width: "15%",
                    backgroundColor: "#003366",
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    color: "#FFFFFF",

                    paddingLeft: "5rem",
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
                  {props.audit_id}
                </TableCell>
                <TableCell
                  align="left"
                  sx={{
                    width: "15%",
                    backgroundColor: "#003366",
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    color: "#FFFFFF",

                    padding: "0.5rem",
                    paddingLeft: "5rem",
                    borderBottom: "2px solid #000000",
                  }}
                >
                  Branch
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
                  {props.branch}
                </TableCell>
              </TableRow>
              <TableRow
                style={{
                  borderBottom: "2px solid #000000",
                  borderTop: "2px solid #000000",
                }}
              >
                <TableCell
                  align="left"
                  style={{
                    width: "15%",
                    backgroundColor: "#003366",
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    color: "#FFFFFF",
                    textAlign: "left",
                    paddingLeft: "5rem",
                    padding: "0.5rem",
                    borderBottom: "2px solid #000000",
                  }}
                >
                  Department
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
                    paddingLeft: "2.5rem",
                    padding: "0.5rem",
                    paddingRight: "3%",
                  }}
                >
                  {" "}
                  {props.dept}
                </TableCell>
                <TableCell
                  align="left"
                  sx={{
                    width: "15%",
                    backgroundColor: "#003366",
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    color: "#FFFFFF",
                    textAlign: "left",
                    padding: "0.5rem",
                    paddingLeft: "5rem",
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
                  {props.auditee_name}
                </TableCell>
              </TableRow>
              <TableRow
                style={{
                  borderBottom: "2px solid #000000",
                  borderTop: "2px solid #000000",
                }}
              >
                <TableCell
                  align="left"
                  style={{
                    width: "15%",
                    backgroundColor: "#003366",
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    color: "#FFFFFF",

                    padding: "0.5rem",
                    paddingLeft: "5rem",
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
                  {props.date}
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    width: "15%",
                    backgroundColor: "#003366",
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    color: "#FFFFFF",

                    padding: "0.5rem",
                    borderBottom: "2px solid #000000",
                  }}
                >
                  Reports View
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
                  <Grid>
                    <PictureAsPdfIcon
                      sx={{
                        color: "#003366",
                        borderRadius: "5px",
                        width: 35,
                        height: 35,
                        cursor: "pointer",
                        "&:hover": { color: "rgb(0, 51, 102, 0.5)" },
                      }}
                      onClick={(e) => {
                        handleOpenPreview(
                          props.audit_id,
                          props.branch,
                          props.dept
                        );
                      }}
                    />
                  </Grid>
                </TableCell>
              </TableRow>
            </Table>
          </Grid>

          <Grid style={{ marginTop: "1rem" }}>
            {detailRootCause.length > 0 &&
              detailRootCause.map((item, key) => {
                return (
                  <Grid>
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
                      <Grid item xs={12} sx={{ display: "flex" }}>
                        <GridPaper4 sx={{ borderRight: "1px solid #FFFFFF" }}>
                          Root Cause
                        </GridPaper4>
                        <GridPaper4 sx={{ borderRight: "1px solid #FFFFFF" }}>
                          Corrections
                        </GridPaper4>
                        <GridPaper4>Corrective Action To Be Taken</GridPaper4>
                      </Grid>
                      <Grid
                        item
                        xs={12}
                        sx={{
                          display: "flex",
                          height: "fit-content",
                          border: "2px solid #003366",
                          marginBottom: "1rem",
                        }}
                      >
                        <Grid item xs={4}>
                          {" "}
                          <TextField
                            name="RootCals"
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
                            id="multiLine1"
                            multiline
                            // maxRows={4}
                            sx={{ width: "80%", margin: "5px 3rem" }}
                            value={item.root_cls}
                          />
                        </Grid>
                        <Grid
                          item
                          xs={4}
                          sx={{
                            borderLeft: "1px solid #000000",
                            borderRight: "1px solid #000000",
                          }}
                        >
                          <TextField
                            name="Correct"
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
                            id="multiLine1"
                            multiline
                            sx={{ width: "80%", margin: "5px 3rem" }}
                            value={item.corr}
                          />{" "}
                        </Grid>
                        <Grid item xs={4}>
                          {" "}
                          <TextField
                            name="CorrAction"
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
                            id="multiLine1"
                            multiline
                            // maxRows={4}
                            sx={{ width: "80%", margin: "5px 3rem" }}
                            value={item.corr_action}
                          />
                        </Grid>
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
                            height: "fit-content",
                            borderRight: "2px solid #003366",
                            borderBottom: "2px solid #003366",
                            borderLeft: "2px solid #003366",
                          }}
                        >
                          <TextField
                            name="permCorr"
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
                            id="multiLine1"
                            multiline
                            // maxRows={4}
                            sx={{ width: "80%", margin: "5px 10rem 5px 12rem" }}
                            value={item.per_corr_action}
                          />
                        </Box>
                      </Paper>
                    </Grid>
                  </Grid>
                );
              })}

            <Grid
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                marginTop: "2rem",
              }}
              gap={50}
            >
              <AuditorDetailButton
                onClick={() =>
                  handleAccept(props.audit_id, props.branch, props.dept)
                }
              >
                Accept
              </AuditorDetailButton>
              <AuditorDetailButton>Revaluate</AuditorDetailButton>
            </Grid>
          </Grid>

          <IconButton size="large" onClick={closeModaldtetail}>
            <CloseIcon fontSize="large" sx={styleIcon} />
          </IconButton>
        </Box>
      </Modal>

      <TableContainer>
        <Table
          sx={{ width: "100%", border: "2px solid rgba(224, 224, 224, 1)" }}
          aria-label="customized table"
        >
          <TableHead>
            <TableRow>
              {ColumnsData &&
                ColumnsData.map((item) => (
                  <TableCell
                    sx={{
                      backgroundColor: `${themes.bgColor.header}`,
                      fontSize: "1.5rem",
                      fontFamily: "Times New Roman",
                    }}
                    key={item.label}
                    align={item.align}
                  >
                    {item.label}
                  </TableCell>
                ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {props.rowsData &&
              props.rowsData.map((subrow, id) => {
                return (
                  <TableRow key={id}>
                    <TableCell
                      style={{
                        textAlign: "left",
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                        paddingLeft: "1rem",
                        borderBottom: "1px solid rgb(63, 114, 175,0.3)",
                      }}
                    >
                      {subrow.clasref}
                    </TableCell>
                    <TableCell
                      style={{
                        textAlign: "left",
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                        padding: "8px",
                        borderBottom: "1px solid rgb(63, 114, 175,0.3)",
                      }}
                    >
                      {subrow.obs}
                    </TableCell>
                    <TableCell
                      style={{
                        textAlign: "center",
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                        padding: "8px",
                        borderBottom: "1px solid rgb(63, 114, 175,0.3)",
                      }}
                    >
                      {subrow.status}
                    </TableCell>
                    <TableCell
                      style={{
                        textAlign: "center",
                        fontSize: "1.2rem",
                        fontFamily: "Times New Roman",
                        padding: "8px",
                        borderBottom: "1px solid rgb(63, 114, 175,0.3)",
                      }}
                    >
                      {subrow.status === "NC" || subrow.status === "O-" ? (
                        <IconButton>
                          <InfoIcon
                            sx={{
                              width: "1em",
                              height: "1em",
                              color: "#003366",
                            }}
                            onClick={() => {
                              handleInfoIcon(
                                subrow.obs_id,
                                props.audit_id,
                                props.branch,
                                props.dept
                              );
                            }}
                          />
                        </IconButton>
                      ) : (
                        <IconButton disabled>
                          <InfoIcon
                            sx={{
                              width: "1em",
                              height: "1em",
                              color: "grey",
                            }}
                          />
                        </IconButton>
                      )}
                    </TableCell>
                    <TableCell
                      style={{
                        textAlign: "center",
                        fontSize: "1.2rem",
                        fontFamily: "Times New Roman",
                        padding: "8px",
                        borderBottom: "1px solid rgb(63, 114, 175,0.3)",
                      }}
                    >
                      <IconButton
                        disabled={subrow.flag === "2" ? true : false}
                        onClick={() => {
                          handleReportDetails(
                            subrow.obs_id,
                            props.audit_id,
                            props.branch,
                            props.dept
                          );
                        }}
                      >
                        <Icon
                          icon="mdi:interaction-double-tap"
                          color={subrow.flag === "2" ? "grey" : "red"}
                          height="30"
                          style={{ cursor: "pointer" }}
                        />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                );
              })}
            <TableRow>
              <TableCell
                colSpan={4}
                sx={{
                  width: "100%",
                  // backgroundColor: `${themes.bgColor.header}`,
                  fontSize: "1.5rem",
                  textAlign: "center",
                  verticalAlign: "middle",
                }}
              >
                <TotalsubmitButton
                  disabled={
                    props.rowsData &&
                    props.rowsData.every((subrow) => subrow.flag === "2")
                      ? false
                      : true
                  }
                  onClick={handleOpenSubmit}
                >
                  submit
                </TotalsubmitButton>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default AuditorReportDetail;
