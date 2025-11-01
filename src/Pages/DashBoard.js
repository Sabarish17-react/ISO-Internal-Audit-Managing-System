import React, { useEffect, useState } from "react";
import AuditNavBar from "../Containers/AuditNavBar";
import Grid from "@mui/material/Grid";
import {
  Autocomplete,
  Box,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Modal,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import DoughnutChartRounded from "../Charts/DoughnutChartRounded";
import Barchart from "../Charts/Barchart";
import InverseBarchart from "../Charts/InverseBarchart";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import {
  DatePicker,
  LocalizationProvider,
  pickersLayoutClasses,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import axios from "axios";
import BarchartNegative from "../Charts/BarchartNegative";
import { TapAndPlay } from "@mui/icons-material";
import InfoIcon from "@mui/icons-material/Info";
import LoadingProgress from "./LoadingProgress";
import CloseIcon from "@mui/icons-material/Close";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import { GridPaper4 } from "../Styles/Styles";
import DownloadForOfflineRoundedIcon from "@mui/icons-material/DownloadForOfflineRounded";
const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "99%",
  height: "95%",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 2,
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

const DashBoard = () => {
  const [age, setAge] = useState("");
  const [auditId, setAuditId] = useState("");
  const [auditIdList, setAuditIdList] = useState([]);
  const [auditIdnum, setAuditIdNum] = useState([]);
  const [year, setYear] = useState(dayjs());
  const [totalauditdetail, setTotalAuditdetails] = useState({});
  const [piedata, setPieData] = useState([]);
  const [branchList, setBranchList] = useState([]);
  const [updatedbranch, setUpdatedBranch] = useState("");
  const [department, setDepartment] = useState([]);
  const [updatedDepartment, setUpdatedDepartment] = useState("");
  const [xaxisdata, setXaxisData] = useState({
    data: [],
    auditNo: [],
    p: [],
    n: [],
    oi: [],
    nc: [],
  });
  const [nonconfdata, setNonConfData] = useState({
    data: [],
    auditNo: [],
    dept: [],
    nc: [],
    n: [],
    p: [],
    oi: [],
  });

  const [performancedata, setPerformanceData] = useState({
    data: [],
    auditNo: [],
    dept: [],
    tot_count: [],
  });

  const [openmodal, setOpenModal] = useState(false);
  const [status, setStatus] = useState("");
  const [modalBranchList, setModalBranchList] = useState([]);
  const [modalDepList, setModalDepList] = useState([]);
  const [modalbranch, setModalBranch] = useState("");
  const [overAlllist, setOverAllList] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [tablerows, setTableRows] = useState([]);
  const [openPdf, setOpenPdf] = useState(false);
  const [obsIdIcon, setobsIDIcon] = useState("");
  const [pdffileName, setPdfFileName] = useState([]);
  const [openTableModal, setOpenTableModal] = useState(false);
  const [modalAuditee, setModalAuditee] = useState("");
  const [dropdownStatus, setDropdownStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const closeModaldtetailTable = () => {
    setOpenTableModal(false);
  };

  const handleChangeYear = (e) => {
    setYear(e);
  };

  const handleChangeAuditId = (value) => {
    // console.log(value);
    setAuditId(value);
  };

  const getTableDashPieData = (audId) => {
    const dashPieData = {
      json_type: "get dash audit data",
      year: dayjs(year).format("YYYY"),
      audit_id: audId,
    };

    console.log(dashPieData);

    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
        JSON.stringify(dashPieData),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        setTotalAuditdetails(JSON.parse(response.data));
      });
  };

  const getBranchDropList = () => {
    const payload = {
      json_type: "get master branch",
    };
    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
        JSON.stringify(payload),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        setUpdatedBranch(JSON.parse(response.data).data[0].branch);
        getDeptList(JSON.parse(response.data).data[0].branch);
        setBranchList(JSON.parse(response.data).data);
        console.log(JSON.parse(response.data).data);
      });
  };

  const getDeptList = (branch) => {
    const payload2 = {
      json_type: "get master dept",
      branch: branch,
    };
    // console.log(payload2);
    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
        JSON.stringify(payload2),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        // console.log(response.data);
        setUpdatedDepartment(JSON.parse(response.data).data[0].dept);
        setDepartment(JSON.parse(response.data).data);
      });
  };

  const getAuditId = (yr) => {
    let getMonth = {
      json_type: "get plan",
      year: dayjs(yr).format("YYYY"),
    };
    // console.log(getMonth);

    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
        JSON.stringify(getMonth),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        // console.log(response.data);

        if (JSON.parse(response.data).json_sts == "1") {
          if (JSON.parse(response.data).data.length != 0) {
            let monthItem = JSON.parse(response.data).data.map((item) => ({
              month: item.plan_1,
              monthid: item.plant_1_id,
            }));
            setAuditId(JSON.parse(response.data).data[0].plant_1_id);
            getBarChartData(JSON.parse(response.data).data[0].plant_1_id);

            getTableDashPieData(JSON.parse(response.data).data[0].plant_1_id);
            // getBarChartData(
            //   updatedbranch,
            //   updatedDepartment,
            //   JSON.parse(response.data).data[0].plant_1_id
            // );
            setAuditIdNum(JSON.parse(response.data).data[0].plant_1_id);
            setAuditIdList(monthItem);
            // console.log(monthItem);
          } else {
            alert("Plan Not Available.!");
            setAuditIdList([]);
          }
        } else {
          alert(JSON.parse(response.data).error_msg);
        }
      });
  };

  const getBarChartData = (id) => {
    console.log(updatedbranch, updatedDepartment);
    const payload = {
      json_type: "get dash audit wisedata ",
      branch: updatedbranch,
      dept: updatedDepartment,
      audit_id: id,
    };
    console.log(payload);
    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
        JSON.stringify(payload),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);
        if (JSON.parse(response.data).data.length > 0) {
          let XAxis = JSON.parse(response.data).data.map(
            (item) => item.audit_id
          );
          let Positive = JSON.parse(response.data).data.map((item) => item.P);
          let Negative = JSON.parse(response.data).data.map((item) => item.N);
          let OI = JSON.parse(response.data).data.map((item) => item.OI);
          let NC = JSON.parse(response.data).data.map((item) => item.NC);
          setXaxisData((prev) => ({
            ...prev,
            auditNo: XAxis,
            p: Positive,
            n: Negative,
            oi: OI,
            nc: NC,
          }));
        } else {
          setXaxisData((prev) => ({
            ...prev,
            auditNo: [],
            dept: [],
            nc: [],
            n: [],
          }));
        }
      });
  };

  const nonConfirmities = (id) => {
    const payload = {
      json_type: "get dash audit report",
      branch: updatedbranch,
      audit_id: id,
    };
    // console.log(payload);

    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
        JSON.stringify(payload),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        console.log(response.data);
        if (JSON.parse(response.data).data.length > 0) {
          console.log(JSON.parse(response.data).data);
          let confAxis = JSON.parse(response.data).data.map(
            (item) => item.audit_id
          );

          let confNegative = JSON.parse(response.data).data.map(
            (item) => item.N
          );
          let confDepartment = JSON.parse(response.data).data.map(
            (item) => item.dept
          );
          let confP = JSON.parse(response.data).data.map((item) => item.P);

          let confOI = JSON.parse(response.data).data.map((item) => item.OI);
          let confNC = JSON.parse(response.data).data.map((item) => item.NC);
          setNonConfData((prev) => ({
            ...prev,
            auditNo: confAxis,
            dept: confDepartment,
            n: confNegative,
            nc: confNC,
            p: confP,
            oi: confOI,
          }));
        } else {
          setNonConfData((prev) => ({
            ...prev,
            auditNo: [],
            dept: [],
            n: [],
            nc: [],
            p: [],
            oi: [],
          }));
        }
        if (JSON.parse(response.data).data1.length > 0) {
          console.log(JSON.parse(response.data).data1);
          let confAudit = JSON.parse(response.data).data1.map(
            (item) => item.audit_id
          );

          let perfDepartment = JSON.parse(response.data).data1.map(
            (item) => item.dept
          );
          let perfCount = JSON.parse(response.data).data1.map(
            (item) => item.tot_count
          );
          setPerformanceData((prev) => ({
            ...prev,
            auditNo: confAudit,
            dept: perfDepartment,
            tot_count: perfCount,
          }));
        } else {
          setPerformanceData((prev) => ({
            ...prev,
            auditNo: [],
            dept: [],
            tot_count: [],
          }));
        }
      });
  };

  const fetchBranchDetails = (auditId, status) => {
    const obsId =
      status === "NC"
        ? "4"
        : status === "O-"
        ? "2"
        : status === "O+"
        ? "1"
        : status === "OI"
        ? "3"
        : "";

    const modalDataBranch = {
      json_type: "get dash obs wise count",
      audit_id: auditId,
      obs_id: obsId,
    };

    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
        JSON.stringify(modalDataBranch),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        let branchDetails = JSON.parse(response.data).data;
        setModalBranchList(branchDetails);

        if (branchDetails.length > 0) {
          const firstBranch = branchDetails[0].branch;
          setSelectedBranch(firstBranch);
          setModalBranch(firstBranch);
          fetchDepartmentDetails(auditId, status, firstBranch);
        }
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  };

  const handleRowClick = (auditId, status) => {
    setOpenModal(true);
    setStatus(status);
    setDropdownStatus(status);
    setOverAllList([]);
    setModalDepList([]);
    setModalBranchList([]);

    fetchBranchDetails(auditId, status);
  };

  const handleChangeDropdown = (event) => {
    const newStatus = event.target.value;
    setDropdownStatus(newStatus);
    setStatus(newStatus);
    // Assuming you have auditId stored in your component's state or props
    const auditId = auditIdnum; // Replace this with the actual auditId or pass it as a prop
    fetchBranchDetails(auditId, newStatus);
  };

  const fetchDepartmentDetails = (auditId, status, branch) => {
    setOverAllList([]);
    setModalDepList([]);
    const obsId =
      status === "NC"
        ? "4"
        : status === "O-"
        ? "2"
        : status === "O+"
        ? "1"
        : status === "OI"
        ? "3"
        : "";
    const modalDataDep = {
      json_type: "get dash depthwise obs",
      audit_id: auditId,
      obs_id: obsId,
      branch: branch,
    };

    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
        JSON.stringify(modalDataDep),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        if (JSON.parse(response.data).json_sts === "1") {
          let departmentDetails = JSON.parse(response.data).data;
          setModalDepList(departmentDetails);

          if (departmentDetails.length > 0) {
            const firstDepartment = departmentDetails[0].dept;
            setSelectedDepartment(firstDepartment);
            fetchOverallDetails(auditId, status, branch, firstDepartment);
          }
        } else {
          setModalDepList([]);
        }
      });
  };

  const fetchOverallDetails = (auditId, status, branch, department) => {
    setOverAllList([]);
    const obsId =
      status === "NC"
        ? "4"
        : status === "O-"
        ? "2"
        : status === "O+"
        ? "1"
        : status === "OI"
        ? "3"
        : "";
    const modalOveralldetails = {
      json_type: "get dash obswise data",
      audit_id: auditId,
      obs_id: obsId,
      branch: branch,
      dept: department,
    };
    setLoading(true);
    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
        JSON.stringify(modalOveralldetails),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        if (JSON.parse(response.data).json_sts === "1") {
          let overallDetails = JSON.parse(response.data).data;
          setOverAllList(overallDetails);
          setLoading(false);
        } else {
          setOverAllList([]);
        }
      });
  };

  const handleGetBranchWiseDetails = (branch, status) => {
    setSelectedBranch(branch);
    fetchDepartmentDetails(auditId, status, branch);
  };

  const handleDepartmentwiseDetails = (branch, status, department) => {
    setSelectedDepartment(department);
    fetchOverallDetails(auditId, status, branch, department);
  };

  const handleInfoClick = (obs_id, branch, department) => {
    setOpenTableModal(true);
    setobsIDIcon(obs_id);
    const payload = {
      json_type: "get mr report",
      obs_id: obs_id,
      audit_id: auditId,
      branch: branch,
      dept: department,
    };
    console.log(payload);
    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters",
        JSON.stringify(payload),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        const tableData = JSON.parse(response.data);
        setTableRows(tableData);
      });
  };

  const handleClose = () => {
    setOpenModal(false);
    setModalBranchList([]);
    setModalDepList([]);
    setOverAllList([]);
  };

  const handleOpenPreviewIcon = (auditId, branch, dept, auditee) => {
    setOpenPdf(true);
    setModalAuditee(auditee);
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

  const handleClosePdf = () => {
    setOpenPdf(false);
  };
  const handlePdfDownload = (filename, name) => {
    const year = dayjs().format("YYYY");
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

  useEffect(() => {
    getBranchDropList();
    getAuditId(year);
  }, [year]);

  useEffect(() => {
    getBarChartData(auditId);
    nonConfirmities(auditId);
  }, [updatedbranch, updatedDepartment]);

  return (
    <React.Fragment>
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
                  sx={{
                    width: "15%",
                    backgroundColor: "#003366",
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    color: "#FFFFFF",
                    // textAlign: "left",
                    padding: "0.5rem",
                    paddingLeft: "3rem",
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
                              auditId,
                              selectedBranch,
                              selectedDepartment,
                              tablerows.auditee_name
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
                Audit No - {auditId}
              </Typography>
            </Grid>
            <Grid>
              <Typography
                sx={{ fontSize: "1.3rem", fontFamily: "Times New Roman" }}
              >
                Auditee - {modalAuditee}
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
      <Modal
        open={openmodal}
        onClose={handleClose}
        style={{ overflowY: "auto" }}
      >
        <Box sx={style}>
          <Typography>
            <Grid
              container
              xs={12}
              style={{
                display: "flex",
                flexDirection: "row",
              }}
            >
              <Grid item xs={2} style={{ textAlign: "left" }}>
                <Typography
                  sx={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.5rem",
                    letterSpacing: 1.2,
                  }}
                >
                  <span>Audit Id - </span>
                  <span>{auditIdnum}</span>
                </Typography>
              </Grid>
              <Grid item xs={8} style={{ textAlign: "center" }}>
                <Typography
                  sx={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.5rem",
                    letterSpacing: 1.2,
                  }}
                >
                  Audit Report: Branch and Departmentwise {status}
                </Typography>
              </Grid>
              <Grid item xs={2} style={{ textAlign: "center" }}>
                <Typography
                  sx={{
                    fontFamily: "Times New Roman",
                    fontSize: "1.5rem",
                    letterSpacing: 1.2,
                  }}
                >
                  <FormControl sx={{ width: 150 }}>
                    <Select
                      sx={{ fontFamily: "Times New Roman", fontSize: "1.5rem" }}
                      variant="standard"
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      value={dropdownStatus}
                      onChange={handleChangeDropdown}
                      disableUnderline
                    >
                      <MenuItem
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.4rem",
                        }}
                        value={"NC"}
                      >
                        NC
                      </MenuItem>
                      <MenuItem
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.4rem",
                        }}
                        value={"O-"}
                      >
                        O-
                      </MenuItem>
                      <MenuItem
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.4rem",
                        }}
                        value={"O+"}
                      >
                        O+
                      </MenuItem>
                      <MenuItem
                        sx={{
                          fontFamily: "Times New Roman",
                          fontSize: "1.4rem",
                        }}
                        value={"OI"}
                      >
                        OI
                      </MenuItem>
                    </Select>
                  </FormControl>
                </Typography>
              </Grid>
            </Grid>
            <hr />
            <Grid
              container
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Grid item xs={12} md={2}>
                <Typography
                  sx={{
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    textAlign: "center",
                    height: 45,
                    letterSpacing: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#f0f0f0",
                    padding: "10px 0",
                    color: "#003366",
                  }}
                >
                  Branchwise {status}
                </Typography>
                <Grid style={{ marginTop: "1rem" }}>
                  <TableContainer style={{ maxHeight: 750 }}>
                    <Table stickyHeader>
                      <TableHead>
                        <TableRow>
                          <TableCell
                            sx={{
                              fontSize: "1.5rem",
                              fontFamily: "Times New Roman",
                              fontWeight: "bold",
                              borderBottom: "1px solid #666666",
                              backgroundColor: "#666666",
                              color: "#fff",
                              position: "sticky",
                              top: 0,
                              zIndex: 1,
                              borderLeft: "1px solid #fff", // Ensure it stays above other content
                            }}
                            rowSpan={2}
                          >
                            Branch
                          </TableCell>
                          <TableCell
                            sx={{
                              fontSize: "1.5rem",
                              fontFamily: "Times New Roman",
                              fontWeight: "bold",
                              borderBottom: "1px solid #fff",
                              backgroundColor: "#666666",
                              color: "#fff",
                              textAlign: "center",
                              position: "sticky",
                              top: 0,
                              zIndex: 1,
                              borderLeft: "1px solid #fff",
                            }}
                            colSpan={2} // Spanning two columns for "Count T" and "Count P"
                          >
                            Count
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell
                            sx={{
                              fontSize: "1.2rem",
                              fontFamily: "Times New Roman",
                              textAlign: "center",
                              borderBottom: "1px solid #666666",
                              backgroundColor: "#666666",
                              color: "#fff",
                              position: "sticky",
                              top: 57, // Adjust this value based on the height of the first header row
                              zIndex: 1, // Ensure it stays above other content
                              borderLeft: "1px solid #fff",
                            }}
                          >
                            T
                          </TableCell>
                          <TableCell
                            sx={{
                              fontSize: "1.2rem",
                              fontFamily: "Times New Roman",
                              textAlign: "center",
                              borderBottom: "1px solid #666666",
                              backgroundColor: "#666666",
                              color: "#fff",
                              position: "sticky",
                              top: 57, // Adjust this value based on the height of the first header row
                              zIndex: 1, // Ensure it stays above other content
                              borderLeft: "1px solid #fff",
                            }}
                          >
                            P
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {modalBranchList &&
                          modalBranchList.map((item) => (
                            <TableRow
                              key={item.branch}
                              onClick={() =>
                                handleGetBranchWiseDetails(item.branch, status)
                              }
                              sx={{
                                backgroundColor:
                                  item.branch === selectedBranch
                                    ? "#f0c0c0"
                                    : "inherit",
                                cursor: "pointer",
                              }}
                            >
                              <TableCell
                                sx={{
                                  fontSize: "1.2rem",
                                  fontFamily: "Times New Roman",
                                  textAlign: "left",
                                  borderBottom: "2px solid #003366",
                                }}
                              >
                                {item.branch}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.4rem",
                                  fontFamily: "Times New Roman",
                                  textAlign: "center",
                                  borderBottom: "2px solid #003366",
                                }}
                              >
                                {item.count}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.4rem",
                                  fontFamily: "Times New Roman",
                                  textAlign: "center",
                                  borderBottom: "2px solid #003366",
                                }}
                              >
                                {item.count_p}
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
              </Grid>

              <Grid item xs={12} md={2}>
                <Typography
                  sx={{
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    textAlign: "center",
                    height: 45,
                    letterSpacing: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#f0f0f0",
                    padding: "10px 0",
                    color: "#003366",
                  }}
                >
                  Departmentwise {status}
                </Typography>
                <Grid style={{ marginTop: "1rem" }}>
                  <TableContainer>
                    <Table stickyHeader>
                      <TableHead>
                        <TableRow>
                          <TableCell
                            sx={{
                              fontSize: "1.5rem",
                              fontFamily: "Times New Roman",
                              fontWeight: "bold",
                              borderBottom: "1px solid #666666",
                              backgroundColor: "#666666",
                              color: "#fff",
                              position: "sticky",
                              top: 0,
                              zIndex: 1, // Ensure it stays above other content
                            }}
                            rowSpan={2}
                          >
                            Department
                          </TableCell>
                          <TableCell
                            sx={{
                              fontSize: "1.5rem",
                              fontFamily: "Times New Roman",
                              fontWeight: "bold",
                              borderBottom: "1px solid #fff",
                              borderLeft: "1px solid #fff",
                              backgroundColor: "#666666",
                              color: "#fff",
                              textAlign: "center",
                              position: "sticky",
                              top: 0,
                              zIndex: 1, // Ensure it stays above other content
                            }}
                            colSpan={2} // Spanning two columns for "Count T" and "Count P"
                          >
                            Count
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell
                            sx={{
                              fontSize: "1.2rem",
                              fontFamily: "Times New Roman",
                              textAlign: "center",
                              borderBottom: "1px solid #666666",
                              borderLeft: "1px solid #fff",
                              backgroundColor: "#666666",
                              color: "#fff",
                              position: "sticky",
                              top: 57, // Adjust this value based on the height of the first header row
                              zIndex: 1, // Ensure it stays above other content
                            }}
                          >
                            T
                          </TableCell>
                          <TableCell
                            sx={{
                              fontSize: "1.2rem",
                              fontFamily: "Times New Roman",
                              textAlign: "center",
                              borderBottom: "1px solid #666666",
                              backgroundColor: "#666666",
                              color: "#fff",
                              position: "sticky",
                              top: 57, // Adjust this value based on the height of the first header row
                              zIndex: 1, // Ensure it stays above other content
                            }}
                          >
                            P
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {modalDepList &&
                          modalDepList.map((item) => (
                            <TableRow
                              key={item.dept}
                              onClick={() =>
                                handleDepartmentwiseDetails(
                                  selectedBranch,
                                  status,
                                  item.dept
                                )
                              }
                              sx={{
                                backgroundColor:
                                  item.dept === selectedDepartment
                                    ? "#f0c0c0"
                                    : "inherit",
                                cursor: "pointer",
                              }}
                            >
                              <TableCell
                                sx={{
                                  fontSize: "1.4rem",
                                  fontFamily: "Times New Roman",
                                  textAlign: "left",
                                  borderBottom: "2px solid #003366",
                                }}
                              >
                                {item.dept}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.4rem",
                                  fontFamily: "Times New Roman",
                                  textAlign: "center",
                                  borderBottom: "2px solid #003366",
                                }}
                              >
                                {item.count}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.4rem",
                                  fontFamily: "Times New Roman",
                                  textAlign: "center",
                                  borderBottom: "2px solid #003366",
                                }}
                              >
                                {item.count_p}
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
              </Grid>

              <Grid item xs={12} md={7}>
                <Typography
                  sx={{
                    fontSize: "1.5rem",
                    fontFamily: "Times New Roman",
                    textAlign: "center",
                    height: 45,
                    letterSpacing: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#f0f0f0",
                    padding: "10px 0",
                    color: "#003366",
                  }}
                >
                  Details of {status} Assessment
                </Typography>
                <Grid style={{ marginTop: "1rem" }}>
                  <TableContainer style={{ maxHeight: 750 }}>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell
                            sx={{
                              fontSize: "1.5rem",
                              fontFamily: "Times New Roman",
                              fontWeight: "bold",
                              textAlign: "center",
                              width: "15%",
                              backgroundColor: "#666666",
                              color: "#fff",
                            }}
                          >
                            Class Ref
                          </TableCell>
                          <TableCell
                            sx={{
                              fontSize: "1.5rem",
                              fontFamily: "Times New Roman",
                              fontWeight: "bold",
                              textAlign: "center",
                              width: "70%",
                              backgroundColor: "#666666",
                              color: "#fff",
                            }}
                          >
                            Observation
                          </TableCell>
                          <TableCell
                            sx={{
                              fontSize: "1.5rem",
                              fontFamily: "Times New Roman",
                              fontWeight: "bold",
                              textAlign: "center",
                              width: "10%",
                              backgroundColor: "#666666",
                              color: "#fff",
                            }}
                          >
                            Status
                          </TableCell>
                          <TableCell
                            sx={{
                              fontSize: "1.5rem",
                              fontFamily: "Times New Roman",
                              fontWeight: "bold",
                              textAlign: "center",
                              width: "5%",
                              backgroundColor: "#666666",
                              color: "#fff",
                            }}
                          >
                            Info
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {overAlllist &&
                          overAlllist.map((item) => (
                            <TableRow key={item.clas_ref}>
                              <TableCell
                                sx={{
                                  fontSize: "1.4rem",
                                  fontFamily: "Times New Roman",
                                  textAlign: "left",
                                  padding: 0,
                                  lineHeight: 2,
                                  borderBottom: "2px solid #003366",
                                }}
                              >
                                {item.clas_ref}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.3rem",
                                  fontFamily: "Times New Roman",
                                  textAlign: "left",
                                  padding: 0,
                                  lineHeight: 2,
                                  borderBottom: "2px solid #003366",
                                }}
                              >
                                {item.obs}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.4rem",
                                  fontFamily: "Times New Roman",
                                  textAlign: "center",
                                  padding: 0,
                                  lineHeight: 2,
                                  borderBottom: "2px solid #003366",
                                }}
                              >
                                {item.sts}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontSize: "1.4rem",
                                  fontFamily: "Times New Roman",
                                  textAlign: "center",
                                  padding: 0,
                                  lineHeight: 2,
                                  borderBottom: "2px solid #003366",
                                }}
                              >
                                <IconButton
                                  style={{ color: "#003366", padding: 0 }}
                                >
                                  <InfoIcon
                                    onClick={() => {
                                      handleInfoClick(
                                        item.obs_id,
                                        selectedBranch,
                                        selectedDepartment
                                      );
                                    }}
                                  />
                                </IconButton>
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
              </Grid>
            </Grid>
          </Typography>
          <IconButton>
            <CloseIcon
              onClick={handleClose}
              style={{ position: "fixed", right: 0, top: "0", color: "red" }}
            />
          </IconButton>
        </Box>
      </Modal>
      <AuditNavBar />
      <div style={{ marginBottom: "70px" }}>
        <Grid
          container
          xs={12}
          md={12}
          lg={12}
          justifyContent="center"
          spacing={2}
          sx={{ pl: 2 }}
        >
          <Grid item xs={12} md={12} lg={5}>
            <Paper elevation={3} sx={{ p: 1, overflow: "auto" }}>
              <Grid item xs={12} style={{ display: "flex" }}>
                <Grid
                  item
                  xs={5}
                  sx={{
                    textAlign: "center",
                    fontSize: "2rem",
                    fontFamily: "Times New Roman",
                    borderBottom: "1px solid #003366",
                  }}
                >
                  Audit Statistics
                </Grid>
                <Grid
                  item
                  xs={7}
                  style={{
                    display: "flex",
                    gap: 50,
                    justifyContent: "center",
                    alignItems: "center",
                    borderBottom: "1px solid #003366",
                  }}
                >
                  <Grid width={"30%"}>
                    <FormControl
                      sx={{
                        width: "80%",
                      }}
                      size="small"
                    >
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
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
                          minDate={dayjs("2018-01-01")}
                          maxDate={dayjs("2033-01-01")}
                          value={year}
                          onChange={(newYear) => {
                            handleChangeYear(newYear);
                            getAuditId(newYear);
                          }}
                        />
                      </LocalizationProvider>
                    </FormControl>
                  </Grid>

                  <Grid width={"40%"}>
                    <FormControl style={{ width: "90%" }} variant="standard">
                      <Select
                        sx={{
                          fontSize: "1.4rem",
                          fontFamily: "Times New Roman",
                          "& .MuiSvgIcon-root": {
                            width: "1.2em",
                            height: "1.2em",
                          },
                        }}
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        value={auditId}
                        onChange={(e) => {
                          handleChangeAuditId(e.target.value);
                          setAuditIdNum(e.target.value);
                          getTableDashPieData(e.target.value);
                          getBarChartData(e.target.value);
                          nonConfirmities(e.target.value);
                        }}
                        disableUnderline
                      >
                        {auditIdList.map((id, key) => {
                          return (
                            <MenuItem
                              style={{
                                fontSize: "1.3rem ",
                                fontFamily: "Times New Roman",
                              }}
                              key={key}
                              value={id.monthid}
                              name={id.month}
                            >
                              {id.month}
                            </MenuItem>
                          );
                        })}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid width={"30%"} sx={{ fontSize: "1.2rem" }}>
                    IQA : {auditIdnum}
                  </Grid>
                </Grid>
              </Grid>

              <Grid
                item
                xs={12}
                md={12}
                lg={12}
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Grid item xs={12} md={12} lg={6}>
                  <DoughnutChartRounded
                    chartdata={[
                      { value: totalauditdetail.P, name: "O+" },
                      { value: totalauditdetail.N, name: "O-" },
                      { value: totalauditdetail.OI, name: "OI" },
                      { value: totalauditdetail.NC, name: "NC" },
                    ]}
                    innerRadius="45%"
                    outterRadius="75%"
                    chartHeight="350"
                  />
                </Grid>
                <Grid item xs={12} md={12} lg={6}>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell
                            style={{
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              borderBottom: "0.5px solid #003366",
                              padding: 12,
                            }}
                          ></TableCell>
                          <TableCell
                            style={{
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              borderBottom: "0.5px solid #003366",
                              padding: 12,
                            }}
                          >
                            Count
                          </TableCell>
                          <TableCell
                            style={{
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              borderBottom: "0.5px solid #003366",
                              padding: 12,
                            }}
                          >
                            Pending
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        <TableRow>
                          <TableCell
                            style={{
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              borderBottom: "0.5px solid #003366",
                              padding: 12,
                            }}
                          >
                            No Of Audits
                          </TableCell>
                          <TableCell
                            style={{
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              borderBottom: "0.5px solid #003366",
                              padding: 12,
                              textAlign: "center",
                            }}
                          >
                            {totalauditdetail.count}
                          </TableCell>
                          <TableCell
                            style={{
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              borderBottom: "0.5px solid #003366",
                              padding: 12,
                              textAlign: "center",
                            }}
                          >
                            -
                          </TableCell>
                        </TableRow>

                        <TableRow
                          hover
                          style={{ cursor: "pointer" }}
                          onClick={() => handleRowClick(auditIdnum, "NC")}
                        >
                          <TableCell
                            style={{
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              borderBottom: "0.5px solid #003366",
                              padding: 12,
                            }}
                          >
                            Audit with NC
                          </TableCell>
                          <TableCell
                            style={{
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              borderBottom: "0.5px solid #003366",
                              padding: 12,
                              textAlign: "center",
                            }}
                          >
                            {totalauditdetail.NC}
                          </TableCell>
                          <TableCell
                            style={{
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              borderBottom: "0.5px solid #003366",
                              padding: 12,
                              textAlign: "center",
                            }}
                          >
                            {totalauditdetail.P_NC}
                          </TableCell>
                        </TableRow>
                        <TableRow
                          hover
                          sx={{
                            cursor: "pointer",
                          }}
                          onClick={() => handleRowClick(auditIdnum, "O-")}
                        >
                          <TableCell
                            style={{
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              borderBottom: "0.5px solid #003366",
                              padding: 12,
                            }}
                          >
                            Audit with O-
                          </TableCell>
                          <TableCell
                            style={{
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              borderBottom: "0.5px solid #003366",
                              padding: 12,
                              textAlign: "center",
                            }}
                          >
                            {totalauditdetail.N}
                          </TableCell>
                          <TableCell
                            style={{
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              borderBottom: "0.5px solid #003366",
                              padding: 12,
                              textAlign: "center",
                            }}
                          >
                            {totalauditdetail.P_N}
                          </TableCell>
                        </TableRow>
                        <TableRow
                          hover
                          style={{ cursor: "pointer" }}
                          onClick={() => handleRowClick(auditIdnum, "O+")}
                        >
                          <TableCell
                            style={{
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              borderBottom: "0.5px solid #003366",
                              padding: 12,
                            }}
                          >
                            Audit with O+
                          </TableCell>
                          <TableCell
                            style={{
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              borderBottom: "0.5px solid #003366",
                              padding: 12,
                              textAlign: "center",
                            }}
                          >
                            {totalauditdetail.P}
                          </TableCell>
                          <TableCell
                            style={{
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              borderBottom: "0.5px solid #003366",
                              padding: 12,
                              textAlign: "center",
                            }}
                          >
                            {/* {totalauditdetail.P_P} */}-
                          </TableCell>
                        </TableRow>
                        <TableRow
                          hover
                          style={{ cursor: "pointer" }}
                          onClick={() => handleRowClick(auditIdnum, "OI")}
                        >
                          <TableCell
                            style={{
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              borderBottom: "0.5px solid #003366",
                              padding: 12,
                            }}
                          >
                            Audit with OI
                          </TableCell>
                          <TableCell
                            style={{
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              borderBottom: "0.5px solid #003366",
                              padding: 12,
                              textAlign: "center",
                            }}
                          >
                            {totalauditdetail.OI}
                          </TableCell>
                          <TableCell
                            style={{
                              fontSize: "1.4rem",
                              fontFamily: "Times New Roman",
                              borderBottom: "0.5px solid #003366",
                              padding: 12,
                              textAlign: "center",
                            }}
                          >
                            {/* {totalauditdetail.P_OI} */}-
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
          <Grid item xs={12} md={12} lg={7}>
            <Paper elevation={3} sx={{ p: 1, height: "100%" }}>
              <Grid
                xs={12}
                md={12}
                style={{
                  display: "flex",
                }}
              >
                <Grid
                  item
                  xs={7}
                  md={7}
                  sx={{
                    textAlign: "center",

                    fontSize: "2rem",
                    fontFamily: "Times New Roman",
                    borderBottom: "1px solid #003366",
                  }}
                >
                  Comparision
                </Grid>
                <Grid
                  width={"100%"}
                  item
                  xs={5}
                  md={5}
                  sx={{
                    display: "flex",
                    justifyContent: "space-evenly",
                    alignItems: "center",
                    borderBottom: "1px solid #003366",
                  }}
                >
                  <Grid width={"45%"}>
                    <Autocomplete
                      disableClearable
                      id="combo-box-demo"
                      options={
                        branchList && Array.isArray(branchList)
                          ? branchList.map((option) => option.branch)
                          : null
                      }
                      value={updatedbranch || ""}
                      onChange={(event, newBranch) => {
                        setUpdatedBranch(newBranch);
                        console.log(newBranch);
                        getDeptList(newBranch);
                      }}
                      sx={{ width: "100%" }}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          variant="standard"
                          InputProps={{
                            ...params.InputProps,
                            sx: {
                              fontSize: 18.5,
                            },
                            disableUnderline: true,
                          }}
                        />
                      )}
                    />
                  </Grid>
                  <Grid width={"45%"}>
                    <Autocomplete
                      disableClearable
                      id="combo-box-demo"
                      options={
                        department && Array.isArray(department)
                          ? department.map((option) => option.dept)
                          : null
                      }
                      value={updatedDepartment || ""}
                      onChange={(event, newDept) => {
                        setUpdatedDepartment(newDept);
                        getBarChartData(newDept);
                        console.log(newDept);
                      }}
                      sx={{ width: "100%" }}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          variant="standard"
                          InputProps={{
                            sx: {
                              fontSize: 18.5,
                            },

                            ...params.InputProps,
                            disableUnderline: true,
                          }}
                        />
                      )}
                    />
                  </Grid>
                </Grid>
              </Grid>
              <Barchart
                xaxis={xaxisdata.auditNo}
                positive={xaxisdata.p}
                negative={xaxisdata.n}
                OI={xaxisdata.oi}
                NC={xaxisdata.nc}
                customColor="#003366"
                // tooltip="Amount(in Lakhs)"
                barwidth="23"
                chartHeight="350"
                xaxisname="Audit Id"
                // yaxisname="Nos."
              />
            </Paper>
          </Grid>
        </Grid>

        <Grid
          xs={12}
          md={12}
          lg={12}
          style={{
            marginTop: "1rem",
            marginLeft: "1rem",
            marginRight: "1rem",
          }}
        >
          <Grid item xs={12} md={12} lg={12}>
            <Paper elevation={3} sx={{ p: 1 }}>
              <Grid item xs={12}>
                <Grid
                  item
                  xs={12}
                  sx={{
                    display: "flex",
                    justifyContent: "space-evenly",
                    alignItems: "center",
                    fontSize: "2rem",
                    fontFamily: "Times New Roman",
                    borderBottom: "1px solid #003366",
                  }}
                >
                  <Grid
                    item
                    sx={{
                      width: "50%",
                      textAlign: "right",
                      fontSize: "2rem",
                      fontFamily: "Times New Roman",
                    }}
                  >
                    Non Confirmities
                  </Grid>

                  <Grid
                    item
                    sx={{
                      pr: 1,
                      width: "50%",
                      display: "flex",
                      justifyContent: "flex-end",
                      alignItems: "center",
                    }}
                  >
                    <Autocomplete
                      disableClearable
                      id="combo-box-demo"
                      options={
                        branchList && Array.isArray(branchList)
                          ? branchList.map((option) => option.branch)
                          : null
                      }
                      value={updatedbranch || ""}
                      onChange={(event, newBranch) => {
                        setUpdatedBranch(newBranch);
                        console.log(newBranch);
                        getDeptList(newBranch);
                      }}
                      sx={{ width: 200 }}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          variant="standard"
                          InputProps={{
                            ...params.InputProps,
                            sx: {
                              fontSize: 18.5,
                            },
                            disableUnderline: true,
                          }}
                        />
                      )}
                    />
                  </Grid>
                </Grid>
              </Grid>

              <BarchartNegative
                xaxis={nonconfdata.dept}
                positive={nonconfdata.p}
                OI={nonconfdata.oi}
                negative={nonconfdata.n}
                NC={nonconfdata.nc}
                customColor="#003366"
                // tooltip="Amount(in Lakhs)"
                barwidth="23"
                chartHeight="400"
                xaxisname="Department"
                // yaxisname=""
              />
            </Paper>
          </Grid>
        </Grid>

        <Grid
          xs={12}
          md={12}
          lg={12}
          style={{
            marginTop: "1rem",
            marginLeft: "1rem",
            marginRight: "1rem",
          }}
        >
          <Grid item xs={12} md={12} lg={12}>
            <Paper elevation={3}>
              <Grid
                item
                xs={12}
                sx={{
                  display: "flex",
                  justifyContent: "space-evenly",
                  alignItems: "center",
                  borderBottom: "1px solid #003366",
                }}
              >
                <Grid
                  item
                  sx={{
                    width: "50%",
                    textAlign: "right",
                    fontSize: "2rem",
                    fontFamily: "Times New Roman",
                  }}
                >
                  Performance
                </Grid>

                <Grid
                  item
                  sx={{
                    pr: 1,
                    width: "50%",
                    display: "flex",
                    justifyContent: "flex-end",
                  }}
                >
                  <Autocomplete
                    disableClearable
                    id="combo-box-demo"
                    options={
                      branchList && Array.isArray(branchList)
                        ? branchList.map((option) => option.branch)
                        : null
                    }
                    value={updatedbranch || ""}
                    onChange={(event, newBranch) => {
                      setUpdatedBranch(newBranch);
                      console.log(newBranch);
                      getDeptList(newBranch);
                    }}
                    sx={{ width: 200 }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        variant="standard"
                        InputProps={{
                          ...params.InputProps,
                          sx: {
                            fontSize: 18.5,
                          },
                          disableUnderline: true,
                        }}
                      />
                    )}
                  />
                </Grid>
              </Grid>

              <Grid
                item
                xs={12}
                sx={{
                  display: "flex",
                  justifyContent: "flex-start",
                  alignItems: "center",
                }}
              >
                <InverseBarchart
                  xaxis={performancedata.tot_count}
                  yaxis={performancedata.dept}
                  // tooltip="Amount(in Lakhs)"

                  chartHeight="450"
                  xaxisname="Department"
                />
              </Grid>
            </Paper>
          </Grid>
        </Grid>
      </div>
    </React.Fragment>
  );
};

export default DashBoard;
// import React from "react";
// import AuditNavBar from "../Containers/AuditNavBar";
// import { Typography } from "@mui/material";

// const DashBoard = () => {
//   return (
//     <React.Fragment>
//       <AuditNavBar />
//       <Typography style={{ fontSize: "2rem" }}>Work In Progress</Typography>
//     </React.Fragment>
//   );
// };

// export default DashBoard;
