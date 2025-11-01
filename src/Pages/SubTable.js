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
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import Upload from "@mui/icons-material/FileUploadOutlined";
import FileIcon from "@mui/icons-material/InsertDriveFileOutlined";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import CloseIcon2 from "@mui/icons-material/HighlightOffOutlined";
import DownloadForOfflineRoundedIcon from "@mui/icons-material/DownloadForOfflineRounded";
import DeleteForeverOutlinedIcon from "@mui/icons-material/DeleteForeverOutlined";
import { StyledTableCell, TotalsubmitButton } from "../Styles/Styles";
import { Icon } from "@iconify/react";
import { themes } from "../Themes/theme";
import { useState, useEffect } from "react";
import Report from "./Report";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";
import { Button, Grid, Paper, TextField } from "@mui/material";
import React from "react";
import { GridPaper2, GridPaper4 } from "../Styles/Styles";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import UploadFileRoundedIcon from "@mui/icons-material/UploadFileRounded";
import PreviewOutlinedIcon from "@mui/icons-material/PreviewOutlined";
import InfoIcon from "@mui/icons-material/InfoRounded";
import dayjs from "dayjs";
import { set } from "date-fns";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import LoadingProgress from "./LoadingProgress";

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
  border: "solid solid #FFFFFF",
  boxShadow: 24,
  p: 3,
};

const styleEdit = {
  // position: 'fixed',
  // transform: 'translate(10px,10px)',
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 800,
  height: "fit-content",
  bgcolor: "background.paper",
  border: "solid solid #FFFFFF",
  boxShadow: 24,
  p: 3,
};

const fileUpStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "50%",
  bgcolor: "background.paper",
  borderRadius: "5px",
  boxShadow: 24,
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
const styleIcon = {
  top: 3,
  right: 3,
  position: "fixed",
  color: "red",
};

const ColumnsData = [
  { label: "Clause Ref ", align: "center", width: "10%" },
  { label: "Observation", align: "center", width: "70%" },
  { label: "Status", align: "center", width: "8%" },
  { label: "Info", align: "center", width: "6%" },
  { label: "Reports", align: "center", width: "6%" },
];

const SubTable = (props) => {
  console.log(props.rowsData);
  const [openModal, setopenModal] = useState(false);
  const [actionDetails, setActiondetails] = useState([]);
  const [tablevalue, setTableValues] = useState([]);
  const [obsID, setobsID] = useState("");
  const [submitModalopen, setSubmitModalopen] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState("idle");
  const [openUpload, setOpenUpload] = useState(false);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [errorSts, setErrorSts] = useState(null);
  const [openErr, setOpenErr] = useState(false);
  const [openPdf, setOpenPdf] = useState(false);
  const [pdffileName, setPdfFileName] = useState([]);
  const [tablerows, setTableRows] = useState({});
  const [obsIdIcon, setobsIDIcon] = useState("");

  const [openTableModal, setOpenTableModal] = useState(false);
  const [openEditStatus, setOpenEditStatus] = useState(false);

  const [loading, setLoading] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [editObs, setEditObs] = useState("");
  const [remarks, setremarks] = useState("");
  const [obs_ID, setObs_id] = useState("");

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

  const handleClickUpload = () => {
    setOpenUpload(true);
  };

  const handleCloseUpload = () => {
    setOpenUpload(false);
  };

  const handleOpen = () => {
    // alert("clicked2");
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);

    // setSelectedFiles([]);
  };

  const handleFilesDrop = (event) => {
    event.preventDefault();
    const files = event.dataTransfer.files;
    handleFilesSelection(files);
  };

  const handleFilesSelection = (files) => {
    setError(false);
    const allowedFileTypes = [
      "image/jpeg",
      "image/png",
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // Excel (.xlsx)
      "application/vnd.ms-excel", // Excel (.xls)
      "application/vnd.openxmlformats-officedocument.presentationml.presentation", // PowerPoint (.pptx)
      "application/vnd.ms-powerpoint", // PowerPoint (.ppt)
    ];
    const allowedFileSize = 2 * 1024 * 1024; // 2MB

    const selectedFilesArray = Array.from(files);

    const filteredFiles = selectedFilesArray.filter((file) => {
      // Check file size
      if (file.size > allowedFileSize) {
        setErrorMsg(
          `File "${file.name}" exceeds 2MB. Upload file with size < 2MB`
        );
        setError(true);
        setErrorSts("error");
        setOpenErr(true);
        return false;
      }

      // Check file type
      if (!allowedFileTypes.includes(file.type)) {
        setErrorMsg(
          ` "${file.name}" has an invalid file type. Please select only PDF or Image Files.`
        );
        setError(true);
        setErrorSts("error");
        setOpenErr(true);
        return false;
      }

      return true;
    });

    setSelectedFiles((prevSelectedFiles) => [
      ...prevSelectedFiles,
      ...filteredFiles,
    ]);
  };

  const handleRemoveFiles = (file) => {
    setSelectedFiles((prevState) => prevState.filter((f) => f !== file));
  };

  const handleFileInputChange = (event) => {
    const files = event.target.files;
    handleFilesSelection(files);
  };

  const handleUploadFile = (obsid, auditId) => {
    selectedFiles.forEach((file) => {
      const reader = new FileReader();

      reader.onload = function (e) {
        const base64String = e.target.result.split(",")[1];

        const fileObject = {
          name: file.name,
          base64: base64String,
        };

        const payload = {
          json_type: "file upload",
          audit_id: auditId,
          obs_id: obsid,
          year: dayjs(props.year).format("YYYY"),
          file_name: fileObject.name,
          file: fileObject.base64,
        };
        console.log(payload);

        axios
          .post(
            "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/schdule__audit",
            JSON.stringify(payload),
            {
              headers: { "Content-Type": "application/x-www-form-urlencoded" },
            }
          )
          .then((response) => {
            console.log(response.data);
            if (JSON.parse(response.data).json_sts === "1") {
              setErrorMsg(JSON.parse(response.data).error_msg);
              setError(true);
              setErrorSts("success");
              setOpenErr(true);
              handleRemoveFiles(file);
            } else {
              setErrorMsg("Files Not Uploaded");
              setError(true);
              setErrorSts("error");
              setOpenErr(true);
            }
          });
      };

      // Read the file as a data URL (base64)
      reader.readAsDataURL(file);
    });
  };
  const handleOpenPreview = (obsID, auditId, branch, dept) => {
    setOpenPdf(true);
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
  const handleClosePdf = () => {
    setOpenPdf(false);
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

  const handlePdfDownloadDelete = (file, name, audit_id, year) => {
    // Use filter to create a new array excluding the row to be deleted
    const updatedPdfRows = pdffileName.filter(
      (row) => row.file !== file && row.name !== name
    );

    // Update the state to reflect the updated rows
    setPdfFileName(updatedPdfRows);

    const deletePayload = {
      json_type: "delete file",
      ser_name: file,
      file_name: name,
      audit_id: audit_id,
      obs_ID: obsID,
      year: dayjs(year).format("YYYY"),
    };
    console.log(deletePayload);
    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/schdule__audit",
        JSON.stringify(deletePayload),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);
      });
  };
  const [formData, setFormData] = useState({
    permCorr: "",
    CorrAction: "",
    Correct: "",
    RootCals: "",
  });

  const handleAction = (obs_id, audit_id, branch, dept) => {
    setFormData({
      permCorr: "",
      CorrAction: "",
      Correct: "",
      RootCals: "",
    });
    setTableValues([]);
    setopenModal(true);
    // alert(obs_id);
    // alert(audit_id);
    // alert(branch);
    // alert(dept);
    setobsID(obs_id);
    let userObj = {
      json_type: "get action report",
      obs_id: obs_id,
      audit_id: audit_id,
      branch: branch,
      dept: dept,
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
        let tableModaldetails = JSON.parse(response.data).data.map((item) => ({
          root_cls: item.root_cls,
          corr: item.corr,
          corr_action: item.corr_action,
          per_corr_action: item.per_corr_action,
        }));

        setFormData({
          permCorr: JSON.parse(response.data).data[0].per_corr_action,
          CorrAction: JSON.parse(response.data).data[0].corr_action,
          Correct: JSON.parse(response.data).data[0].corr,
          RootCals: JSON.parse(response.data).data[0].root_cls,
        });

        setTableValues(tableModaldetails);
        console.log(tableModaldetails);
        setActiondetails(JSON.parse(response.data));
        console.log(JSON.parse(response.data));
      });
  };

  const closeModaldtetail = () => {
    setopenModal(false);
  };

  const handleSave = (audit_id, branch, dept) => {
    // alert(JSON.stringify(formData));
    const userObjsave = {
      json_type: "auditee save",
      branch: branch,
      dept: dept,
      audit_id: audit_id,
      obs_id: obsID,
      root_cls: formData.RootCals,
      corr: formData.Correct,
      corr_action: formData.CorrAction,
      per_corr_action: formData.permCorr,
    };
    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/schdule__audit",
        JSON.stringify(userObjsave),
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

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    const cleanedValue = value.replace(/['"]/g, ""); // Remove double quotes (") and apostrophes (')
    setFormData((prevState) => ({
      ...prevState,
      [name]: cleanedValue,
    }));
  };

  const validateInput = (event) => {
    const { value } = event.target;
    if (value.includes('"') || value.includes("'") || value.includes("`")) {
      const cleanedValue = value.replace(/['"`]/g, ""); // Remove double quotes (") and apostrophes (')
      event.target.value = cleanedValue;
      handleInputChange(event);
    } else {
      handleInputChange(event);
    }
  };

  const handleSubmit = (audit_id, branch, dept) => {
    if (formData.RootCals === "" || formData.RootCals === undefined) {
      alert(" Type something in rootCause .!");
    } else if (formData.Correct === "" || formData.Correct === undefined) {
      alert(" Type something in correction .!");
    } else if (
      formData.CorrAction === "" ||
      formData.CorrAction === undefined
    ) {
      alert(" Type something in corrective Action .!");
    } else if (formData.permCorr === "" || formData.Correct === undefined) {
      alert(" Type something in permanent correction .!");
    } else {
      setLoading(true);
      const userObjsubmit = {
        json_type: "auditee submit",
        branch: branch,
        dept: dept,
        audit_id: audit_id,
        obs_id: obsID,
        root_cls: formData.RootCals,
        corr: formData.Correct,
        corr_action: formData.CorrAction,
        per_corr_action: formData.permCorr,
      };

      axios
        .post(
          "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/schdule__audit",
          JSON.stringify(userObjsubmit),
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
              closeModaldtetail();
              props.auditeetablerefresh(props.year, props.audit_id);
              props.AduditeTableviewprops(
                props.parentId,
                props.audit_id,
                props.branch,
                props.dept,
                "1"
              );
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
    }
  };

  const handleTotalSubmit = (audit_id, branch, dept) => {
    const userObjTotsubmit = {
      json_type: "auditee final submit",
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
        console.log(JSON.parse(response.data));
        if (JSON.parse(response.data).json_sts === "1") {
          alert("Submitted Successfully.");
          setTimeout(() => {
            setLoading(false); // Set loading state to false after 5 seconds
            handleCloseSubmit();
            props.auditeetablerefresh(props.year, props.audit_id);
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
  const handleOpenPreviewIcon = (auditId, branch, dept) => {
    setOpenPdf(true);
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

  const handleModal = (obs, status, obsID) => {
    setOpenEditStatus(true);
    setSelectedStatus(status);
    setEditObs(obs);
    setObs_id(obsID);
  };
  const handleEditModalClose = () => {
    setOpenEditStatus(false);
  };
  const handleStatusChange = (e) => {
    setSelectedStatus(e.target.value);
  };
  const handleChangeObservation = (e) => {
    setEditObs(e.target.value);
  };
  const handleRemarks = (e) => {
    setremarks(e.target.value);
  };
  const handleEditSubmit = (status, obser, remarks, auditId) => {
    const employeeName =
      sessionStorage.getItem("emp_name") +
      " - " +
      sessionStorage.getItem("emp_no");
    let obs_status;
    if (status === "O-") {
      obs_status = 1;
    } else if (status === "O+") {
      obs_status = 2;
    } else if (status === "OI") {
      obs_status = 3;
    } else if (status === "NC") {
      obs_status = 4;
    }
    const payload = {
      json_type: "edit auditee obs data",
      audit_id: auditId,
      obs_id: obs_ID,
      obs_status: obs_status,
      obs: obser,
      remark: remarks,
      upd_by: employeeName,
    };
    console.log(payload);
    setLoading(true);
    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/schdule__audit",
        JSON.stringify(payload),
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
            handleEditModalClose();
            props.AduditeTableviewprops(
              props.parentId,
              props.audit_id,
              props.branch,
              props.dept,
              "1"
            );
          }, 2000);
        }
      });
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

      <Modal open={openPdf}>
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
                Auditee - {props.auditee}
              </Typography>
            </Grid>
          </Grid>
          <Grid item xs={12}>
            <TableContainer style={{ height: 405, marginTop: "1rem" }}>
              <Table stickyHeader style={{ width: "80%", marginLeft: "6rem" }}>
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
                        width: "5%",
                        fontSize: "1.2rem",
                        backgroundColor: "#003366",
                        color: "#FFFFFF",
                        borderRight: "2px solid #FFFFFF",
                      }}
                    >
                      Reports
                    </TableCell>
                    <TableCell
                      align="center"
                      style={{
                        width: "5%",
                        fontSize: "1.2rem",
                        backgroundColor: "#003366",
                        color: "#FFFFFF",
                        borderRight: "2px solid #FFFFFF",
                      }}
                    >
                      Action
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
                                onClick={(e) => {
                                  handlePdfDownload(row.file, row.name);
                                }}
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
                            <Tooltip title="Click to Delete">
                              <IconButton
                                onClick={(e) => {
                                  handlePdfDownloadDelete(
                                    row.file,
                                    row.name,
                                    props.audit_id,
                                    props.year
                                  );
                                }}
                              >
                                <DeleteForeverOutlinedIcon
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
            <CloseIcon style={pdfcloseStyle} onClick={handleClosePdf} />
          </IconButton>
        </Box>
      </Modal>

      <Modal open={isOpen} onClose={handleClose}>
        <Box sx={fileUpStyle}>
          <Paper sx={{ pl: 5, pr: 5 }}>
            <Grid container sx={{ height: 650 }}>
              {error && (
                <Snackbar
                  open={openErr}
                  autoHideDuration={2000}
                  onClose={() => setOpenErr(false)}
                  anchorOrigin={{ vertical: "top", horizontal: "middle" }}
                >
                  <Alert
                    variant="filled"
                    severity={errorSts}
                    onClose={() => setOpenErr(false)}
                    sx={{ width: "50%" }}
                  >
                    {errorMsg}
                  </Alert>
                </Snackbar>
              )}
              <Grid
                item
                xs={12}
                sx={{
                  height: "10%",
                  p: 1,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mt: 1,
                }}
              >
                <Typography
                  sx={{
                    textAlign: "left",
                    fontSize: "2rem",
                    fontWeight: "bold",
                    color: "#003366",
                  }}
                >
                  Upload Files
                </Typography>
                <CloseIcon2
                  onClick={handleClose}
                  sx={{
                    width: 35,
                    height: 35,
                    cursor: "pointer",
                    color: "#003366",
                    "&:hover": { color: "rgb(0, 51, 102,0.5)" },
                  }}
                />
              </Grid>
              <Grid
                item
                xs={12}
                sx={{ display: "flex", height: "75%", p: 1, mt: 1 }}
              >
                <Grid
                  item
                  xs={6}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={handleFilesDrop}
                  sx={{
                    width: 80,
                    height: "100%",
                    border: "5px dashed rgb(63,114,175,0.4)",
                    borderRadius: "5px",
                    display: "flex",
                    justifyContent: "space-evenly",
                    flexDirection: "column",
                    alignItems: "center",
                    p: 2,
                  }}
                >
                  <Upload sx={{ width: 130, height: 130, opacity: 0.5 }} />
                  <Typography
                    sx={{
                      height: 10,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    Drag and drop files here, or
                  </Typography>
                  <Button
                    variant="contaained"
                    component="label"
                    htmlfor="fileInput"
                    sx={{
                      textTransform: "capitalize",
                      backgroundColor: "#003366",
                      color: "white",
                      borderRadius: "5px",
                      width: 150,
                      height: 40,
                      "&:hover": { backgroundColor: "rgb(0, 51, 102,0.5)" },
                    }}
                  >
                    <input
                      style={{ display: "none" }}
                      type="file"
                      id="fileInput"
                      accept="*"
                      onChange={handleFileInputChange}
                      multiple
                    />
                    browse files
                  </Button>
                </Grid>
                <Grid
                  item
                  xs={6}
                  sx={{
                    pl: 2,
                    pt: "5px",
                  }}
                >
                  <Grid
                    item
                    xs={12}
                    sx={{
                      display: "flex",
                      justifyContent: "flex-start",
                      alignItems: "center",
                    }}
                  >
                    <Typography
                      sx={{ fontSize: 20, fontWeight: "bold", mb: "5px" }}
                    >
                      Selected Files
                    </Typography>
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    sx={{
                      height: "91%",
                      overflowY: "scroll",
                    }}
                  >
                    {selectedFiles.map((file, index) => (
                      <Grid
                        item
                        xs={12}
                        sx={{
                          display: "flex",
                          justifyContent: "flex-start",
                          alignItems: "center",
                          pl: 2,
                          ml: 5,

                          border: "1px solid rgb(0,0,0,0.15)",
                          pt: "3px",
                          pb: "3px",
                          borderRadius: "5px",
                          mb: 2,
                        }}
                      >
                        <FileIcon sx={{ mr: 1, opacity: 0.6 }} />
                        <Typography
                          key={index}
                          sx={{ fontSize: 18, textTransform: "capitalize" }}
                        >
                          {file.name}
                        </Typography>
                        <CloseIcon2
                          onClick={() => {
                            handleRemoveFiles(file);
                          }}
                          sx={{
                            width: 20,
                            height: 20,
                            marginLeft: "auto",
                            cursor: "pointer",
                            color: "#003366",
                            marginRight: "5px",
                            "&:hover": { color: "rgb(0, 51, 102,0.5)" },
                          }}
                        />
                      </Grid>
                    ))}
                  </Grid>
                </Grid>
              </Grid>

              <Grid
                item
                xs={12}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "15%",
                  p: 1,
                }}
              >
                <Button
                  onClick={() => {
                    handleUploadFile(obsID, props.audit_id);
                    handleClickUpload();
                  }}
                  sx={{
                    textTransform: "capitalize",
                    backgroundColor: "#003366",
                    color: "white",
                    borderRadius: "5px",
                    width: 150,
                    height: 40,
                    "&:hover": { backgroundColor: "rgb(0, 51, 102,0.5)" },
                  }}
                  disabled={selectedFiles.length === 0}
                >
                  Upload
                </Button>
              </Grid>
            </Grid>

            <Grid item xs={12}>
              {loadingStatus === "uploading" && (
                <Snackbar
                  open={openUpload}
                  autoHideDuration={2000}
                  onClose={handleCloseUpload}
                  anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                >
                  <Alert
                    onClose={handleCloseUpload}
                    severity="info"
                    sx={{ width: "100%" }}
                  >
                    Uploading files...
                  </Alert>
                </Snackbar>
              )}
              {loadingStatus === "completed" && (
                <Snackbar
                  open={openUpload}
                  autoHideDuration={2000}
                  onClose={handleCloseUpload}
                  anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                >
                  <Alert
                    onClose={handleCloseUpload}
                    severity="success"
                    sx={{ width: "100%" }}
                  >
                    All files uploaded successfully.
                  </Alert>
                </Snackbar>
              )}
            </Grid>
          </Paper>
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
            border: "lid solid #003366",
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
        open={openModal}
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
          <IconButton size="large" onClick={closeModaldtetail}>
            <CloseIcon fontSize="large" sx={styleIcon} />
          </IconButton>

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
                  borderBottom: "lid solid #000000",
                  borderTop: "lid solid #000000",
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
                    paddingLeft: "60px",
                    borderBottom: "1px solid #FFFFFF",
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
                    borderBottom: "1px  solid #000000",
                    padding: "0.5rem",
                    paddingRight: "3%",
                  }}
                >
                  {actionDetails.audit_id}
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
                    paddingLeft: "60px",
                    borderBottom: "1px solid #FFFFFF",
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
                    borderBottom: "1px solid #000000",
                    padding: "0.5rem",
                  }}
                >
                  {" "}
                  {actionDetails.auditor_name}
                </TableCell>
              </TableRow>
              <TableRow
                style={{
                  borderBottom: "1px solid #000000",
                  borderTop: "1px solid #FFFFFF",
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
                    paddingLeft: "60px",
                    borderBottom: "1px solid #FFFFFF",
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
                    borderBottom: "1px solid #000000",
                    padding: "0.5rem",
                    paddingRight: "3%",
                  }}
                >
                  {actionDetails.branch} - {actionDetails.dept}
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
                    paddingLeft: "60px",
                    borderBottom: "1px solid #FFFFFF",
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
                    borderBottom: "1px solid #000000",
                    padding: "0.5rem",
                  }}
                >
                  {actionDetails.auditee_name}
                </TableCell>
              </TableRow>
              <TableRow
                style={{
                  borderBottom: "1px solid #000000",
                  borderTop: "1px solid #000000",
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
                    paddingLeft: "60px",
                    borderBottom: "1px solid #FFFFFF",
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
                    borderBottom: "1px solid #000000",
                    padding: "0.5rem",
                    paddingRight: "3%",
                  }}
                >
                  {actionDetails.date}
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
                    paddingLeft: "60px",
                    borderBottom: "1px solid #FFFFFF",
                  }}
                >
                  Files Upload
                </TableCell>
                <TableCell
                  sx={{
                    width: "100%",
                    backgroundColor: "#FAF9F6",
                    fontSize: "1.2rem",
                    color: "#000000",
                    borderBottom: "lid solid #000000",
                    padding: "0.5rem",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    sx={{
                      opacity: 0.6,
                      fontSize: "1.2rem",
                      fontFamily: "Times New Roman",
                    }}
                  >
                    Click here to Upload file...
                  </Typography>
                  <Grid
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <Grid>
                      {" "}
                      <UploadFileRoundedIcon
                        sx={{
                          color: "#003366",
                          borderRadius: "5px",
                          width: 35,
                          height: 35,
                          cursor: "pointer",
                          "&:hover": { color: "rgb(0, 51, 102, 0.5)" },
                        }}
                        onClick={handleOpen}
                      />
                    </Grid>
                    <Grid style={{ paddingLeft: "10rem" }}>
                      <PreviewOutlinedIcon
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
                            obsID,
                            props.audit_id,
                            props.branch,
                            props.dept
                          );
                        }}
                      />
                    </Grid>
                  </Grid>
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
                      style={{
                        width: "20%",
                        backgroundColor: "#003366",
                        fontSize: "1.8rem",
                        fontFamily: "Times New Roman",
                        color: "#FFFFFF",
                        textAlign: "center",
                        borderRight: "1px solid #ffffff",
                        borderLeft: "1px solid #000000",
                      }}
                    >
                      Clause Ref
                    </TableCell>
                    <TableCell
                      style={{
                        width: "70%",
                        backgroundColor: "#003366",
                        fontSize: "1.8rem",
                        fontFamily: "Times New Roman",
                        color: "#FFFFFF",
                        textAlign: "center",
                        borderRight: "1px solid #ffffff",
                      }}
                    >
                      Observation
                    </TableCell>
                    <TableCell
                      style={{
                        width: "10%",
                        backgroundColor: "#003366",
                        fontSize: "1.8rem",
                        fontFamily: "Times New Roman",
                        textAlign: "center",
                        color: "#FFFFFF",
                        borderRight: "1px solid #000000",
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
                        borderBottom: "1px solid #000000",
                        borderRight: "1px solid #000000",
                        borderLeft: "1px solid #000000",
                      }}
                    >
                      {actionDetails.clas_ref}
                    </TableCell>

                    <TableCell
                      style={{
                        textAlign: "center",
                        width: "10%",
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                        padding: "8px",
                        borderBottom: "1px solid #000000",
                        borderRight: "1px solid #000000",
                      }}
                    >
                      {actionDetails.obs}
                    </TableCell>
                    <TableCell
                      style={{
                        textAlign: "center",
                        width: "10%",
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                        padding: "8px",
                        borderBottom: "1px solid #000000",
                        borderRight: "1px solid #000000",
                      }}
                    >
                      {actionDetails.status}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>

          {tablevalue &&
            tablevalue.map((item, key) => {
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
                        border: "1px solid #003366",
                        marginBottom: "1rem",
                        borderBottom: "1px solid #003366",
                      }}
                    >
                      <Grid
                        item
                        xs={4}
                        sx={{
                          borderRight: "1px solid #000000",
                        }}
                      >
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
                          placeholder={
                            item.root_cls.length === 0
                              ? "Type something..."
                              : item.root_cls
                          }
                          defaultValue={
                            item.root_cls.length === 0 ? null : item.root_cls
                          }
                          id="multiLine1"
                          multiline
                          // maxRows={4}
                          sx={{ width: "80%", margin: "5px 3rem" }}
                          onChange={handleInputChange}
                          onInput={validateInput}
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
                          placeholder={
                            item.corr.length === 0
                              ? "Type something..."
                              : item.corr_action
                          }
                          defaultValue={
                            item.corr.length === 0 ? null : item.corr
                          }
                          id="multiLine1"
                          multiline
                          sx={{ width: "80%", margin: "5px 3rem" }}
                          onChange={handleInputChange}
                          onInput={validateInput}
                        />{" "}
                      </Grid>
                      <Grid item xs={4}>
                        {" "}
                        <TextField
                          onChange={handleInputChange}
                          onInput={validateInput}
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
                          placeholder={
                            item.corr_action.length === 0
                              ? "Type something..."
                              : item.corr_action
                          }
                          defaultValue={
                            item.corr_action.length === 0
                              ? null
                              : item.corr_action
                          }
                          id="multiLine1"
                          multiline
                          // maxRows={4}
                          sx={{ width: "80%", margin: "5px 3rem" }}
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
                          borderRight: "1px solid #003366",
                          borderBottom: "1px solid #003366",
                          borderLeft: "1px solid #003366",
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
                          placeholder={
                            item.per_corr_action.length === 0
                              ? "Type something..."
                              : item.per_corr_action
                          }
                          defaultValue={
                            item.per_corr_action.length === 0
                              ? null
                              : item.per_corr_action
                          }
                          id="multiLine1"
                          multiline
                          // maxRows={4}
                          sx={{ width: "80%", margin: "5px 10rem 5px 12rem" }}
                          onChange={handleInputChange}
                          onInput={validateInput}
                        />
                      </Box>
                    </Paper>
                  </Grid>
                </Grid>
              );
            })}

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
                marginLeft: "2rem",
              }}
            >
              <Button
                onClick={() =>
                  handleSave(props.audit_id, props.branch, props.dept)
                }
                sx={{
                  color: "#FFFFFF",
                  height: 50,
                  width: "100%",
                  "&:hover": {
                    backgroundColor: `${themes.bgColor.hover}`,
                  },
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
                onClick={() =>
                  handleSubmit(props.audit_id, props.branch, props.dept)
                }
                sx={{
                  color: "#FFFFFF",
                  height: 50,
                  width: "100%",

                  "&:hover": {
                    backgroundColor: `${themes.bgColor.hover}`,
                  },
                }}
              >
                Submit
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Modal>

      <Modal open={openEditStatus} onClose={handleEditModalClose}>
        <Box sx={styleEdit}>
          <IconButton size="large" onClick={handleEditModalClose}>
            <CloseIcon fontSize="large" sx={styleIcon} />
          </IconButton>
          <Grid
            item
            xs={12}
            container
            justifyContent="left"
            alignItems="center"
          >
            <Grid item xs={12} sx={{ borderBottom: "2px solid #003366" }}>
              <Typography
                sx={{
                  textAlign: "center",
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                  letterSpacing: 2,
                  fontFamily: "Times New Roman",
                }}
              >
                {`${props.branch}  &  ${props.dept}`}
              </Typography>
            </Grid>
            <Grid
              item
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "left",
                alignItems: "center",
                marginTop: "2rem",
              }}
            >
              <Grid
                sx={{
                  textAlign: "left",
                  alignItems: "center",
                  alignContent: "center",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "1.7rem",
                    fontFamily: "Times New Roman",
                    fontWeight: "bold",
                  }}
                >
                  Current status :
                </Typography>
              </Grid>
              <Grid
                sx={{
                  paddingLeft: "30px",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <RadioGroup
                  row
                  value={selectedStatus}
                  onChange={handleStatusChange}
                >
                  <FormControlLabel
                    value="O-"
                    control={<Radio size="medium" />}
                    label={
                      <Typography variant="body1" sx={{ fontSize: "1.5rem" }}>
                        O-
                      </Typography>
                    }
                  />
                  <FormControlLabel
                    value="O+"
                    control={<Radio size="medium" />}
                    label={
                      <Typography variant="body1" sx={{ fontSize: "1.5rem" }}>
                        O+
                      </Typography>
                    }
                  />
                  <FormControlLabel
                    value="NC"
                    control={<Radio size="medium" />}
                    label={
                      <Typography variant="body1" sx={{ fontSize: "1.4rem" }}>
                        NC
                      </Typography>
                    }
                  />
                  <FormControlLabel
                    value="OI"
                    control={<Radio size="medium" />}
                    label={
                      <Typography variant="body1" sx={{ fontSize: "1.4rem" }}>
                        OI
                      </Typography>
                    }
                  />
                </RadioGroup>
              </Grid>
            </Grid>

            <Grid
              item
              xs={12}
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "left",
                alignItems: "center",
                marginTop: "2rem",
              }}
            >
              <Grid
                sx={{
                  textAlign: "left",
                  alignItems: "center",
                  alignContent: "center",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "1.7rem",
                    fontFamily: "Times New Roman",
                    fontWeight: "bold",
                  }}
                >
                  Observation :
                </Typography>
              </Grid>
              <Grid
                item
                xs={8}
                sx={{
                  paddingLeft: "60px",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <TextField
                  variant="standard"
                  value={editObs}
                  inputProps={{
                    style: {
                      fontSize: "1.4rem",
                      fontFamily: "Times New Roman",
                    },
                  }}
                  // InputProps={{ disableUnderline: true }}
                  sx={{ width: "100%" }}
                  multiline
                  onChange={(e) => {
                    handleChangeObservation(e);
                  }}
                />
              </Grid>
            </Grid>
            <Grid
              item
              xs={12}
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "left",
                alignItems: "center",
                marginTop: "2rem",
              }}
            >
              <Grid
                sx={{
                  textAlign: "left",
                  alignItems: "center",
                  alignContent: "center",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "1.7rem",
                    fontFamily: "Times New Roman",
                    fontWeight: "bold",
                  }}
                >
                  <span
                    style={{
                      fontSize: "1.7rem",
                      fontFamily: "Times New Roman",
                      fontWeight: "bold",
                    }}
                  >
                    Remarks
                  </span>
                  <span
                    style={{
                      fontSize: "1rem",
                      fontFamily: "Times New Roman",
                      paddingLeft: "10px",
                    }}
                  >
                    (optional)
                  </span>
                </Typography>
              </Grid>
              <Grid
                item
                xs={8}
                sx={{
                  paddingLeft: "30px",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <TextField
                  variant="standard"
                  value={remarks}
                  autoComplete="off"
                  inputProps={{
                    style: {
                      fontSize: "1.4rem",
                      fontFamily: "Times New Roman",
                    },
                  }}
                  sx={{ width: "100%" }}
                  multiline
                  onChange={(e) => {
                    handleRemarks(e);
                  }}
                />
              </Grid>
            </Grid>
            <Grid item xs={12} sx={{ textAlign: "center", marginTop: "5rem" }}>
              <TotalsubmitButton
                onClick={(e) => {
                  handleEditSubmit(
                    selectedStatus,
                    editObs,
                    remarks,
                    props.audit_id
                  );
                }}
                sx={{
                  fontSize: "1.4rem",
                  fontFamily: "Times New Roman",
                  textTransform: "capitalize",
                }}
                variant="contained"
              >
                Submit
              </TotalsubmitButton>
            </Grid>
          </Grid>
        </Box>
      </Modal>

      <TableContainer>
        <Table
          sx={{ width: "100%", border: "1px solid rgba(224, 224, 224, 1)" }}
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
                    width={item.width}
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
                      onClick={(e) => {
                        if (subrow.edit === "1") {
                          handleModal(subrow.obs, subrow.status, subrow.obs_id);
                        }
                      }}
                      style={{
                        textAlign: "center",
                        fontSize: "1.3rem",
                        fontFamily: "Times New Roman",
                        padding: "8px",
                        borderBottom: "1px solid rgb(63, 114, 175,0.3)",
                        cursor: subrow.edit === "1" ? "pointer" : "",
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
                      <IconButton disabled={subrow.flag === "1" ? true : false}>
                        <Icon
                          icon="mdi:interaction-double-tap"
                          color={subrow.flag === "1" ? "grey" : "red"}
                          height="30"
                          onClick={() => {
                            handleAction(
                              subrow.obs_id,
                              props.audit_id,
                              props.branch,
                              props.dept
                            );
                          }}
                          style={{ cursor: "pointer" }}
                        />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                );
              })}

            <TableRow>
              <TableCell></TableCell>
              <TableCell
                sx={{
                  width: "100%",
                  // backgroundColor: `${themes.bgColor.header}`,
                  fontSize: "1.5rem",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <TotalsubmitButton
                  onClick={handleOpenSubmit}
                  disabled={
                    props.rowsData &&
                    props.rowsData.every((subrow) => subrow.flag === "1")
                      ? false
                      : true
                  }
                >
                  submit
                </TotalsubmitButton>
              </TableCell>
              <TableCell></TableCell>
              <TableCell></TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default SubTable;
