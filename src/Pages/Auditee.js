import {
  Table,
  Grid,
  Paper,
  TableContainer,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
  Button,
  Modal,
  Box,
  IconButton,
  InputAdornment,
  TextField,
  TablePagination,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";
import React from "react";
import AuditNavBar from "../Containers/AuditNavBar";
import { StyledTableCell } from "../Styles/Styles";
import { useState, useEffect } from "react";
import axios from "axios";
import CloseIcon from "@mui/icons-material/Close";
import AuditeeDetails from "./Auditorsdetails";
import { themes } from "../Themes/theme";
import { Radio, RadioButtonChecked } from "@mui/icons-material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import Auditeereports from "./Auditeereports";
import AuditorReports from "./AuditeorReports";
import SubTable from "./SubTable";
import AuditorReportDetail from "./AuditorReportDetail";
import SearchIcon from "@mui/icons-material/Search";
import dayjs from "dayjs";
import {
  DatePicker,
  LocalizationProvider,
  pickersLayoutClasses,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import MrDetail from "./MrDetail";
import AuditeeViewFinal from "./AuditeeViewFinal";
import LoadingProgress from "./LoadingProgress";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import jsPDF from "jspdf";
import "jspdf-autotable"; // Import jsPDF-AutoTable library
const Columns = [
  { label: "Date", align: "center", width: "7%" },
  { label: "Branch", align: "center", width: "10%" },
  { label: "Department", align: "left", width: "14%" },
  { label: "Time", align: "center", width: "10%" },
  { label: "Auditor", align: "center", width: "19%" },
  { label: "Auditee", align: "center", width: "19%" },
  { label: "MR", align: "center", width: "21%" },
  { label: "Report", align: "center", width: "5%" },
];
const style = {
  // position: 'fixed',
  // transform: 'translate(10px,10px)',
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "98%",
  height: "95%",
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
const AuditorDash = () => {
  const [rowsData, setRowsData] = useState([]);
  const [open, setOpen] = useState(false);
  const [openAudit, setOpenAudit] = useState(false);
  const [showTables, setShowTables] = useState(
    Array(rowsData.length).fill(false)
  );
  const [showTablesAuditor, setshowTablesAuditor] = useState([]);
  const [showTablesMrdetail, setshowTableMrDetail] = useState([]);
  const [rowsDataTable, setRowsDataTable] = useState([]);
  const [rowsDataTableMr, setRowsDataTableMr] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [year, setYear] = useState(dayjs());
  const [auditId, setAuditId] = useState("");
  const [auditIdList, setAuditIdList] = useState([]);
  const [auditIdnum, setAuditIdNum] = useState([]);
  const [showTableAuditeeView, setShowTableAudieeView] = useState([]);
  const [AuditeeViewFinalrows, setAuditeeViewFinalrows] = useState([]);
  const [showTableAuditorView, setShowTableAudiorView] = useState([]);
  const [AuditorViewFinalrows, setAuditorViewFinalrows] = useState([]);
  const [showTableMrView, setShowTableMrView] = useState([]);
  const [MrViewFinalrows, setMrViewFinalrows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openPdf, setOpenPdf] = useState(false);
  const [tableData, setTableData] = useState([]);

  const baseURL =
    "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/Get__audit__masters";

  const [modalDetails, setModalDetails] = useState([]);

  const getAuditId = (yr) => {
    let getMonth = {
      json_type: "get plan",
      year: dayjs(yr).format("YYYY"),
    };
    console.log(getMonth);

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
            handleAduitorreload(
              yr,
              JSON.parse(response.data).data[0].plant_1_id
            );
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

  const handleAduitorreload = (year, audit_id) => {
    console.log(audit_id);
    setShowTables([]);
    setshowTablesAuditor([]);
    setshowTableMrDetail([]);
    const AuditReq = {
      json_type: "get await auditor list",
      emp_no: sessionStorage.getItem("emp_no"),
      year: dayjs(year).format("YYYY"),
      audit_id: audit_id,
    };
    console.log(AuditReq);
    setLoading(true);
    axios
      .post(baseURL, JSON.stringify(AuditReq), {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      })
      .then((response) => {
        console.log(response.data);
        setTimeout(() => {
          let AuditDetails = JSON.parse(response.data).data.map((item) => ({
            audit_id: item.audit_id,
            date: item.date,
            from_time: item.from_time,
            to_time: item.to_time,
            branch: item.branch,
            dept: item.dept,
            duration: item.duration,
            auditee: item.auditee,
            auditor: item.auditor,
            obs_start: item.obs_start,
            auditee_start: item.auditee_start,
            mr_start: item.mr_start,
            mr: item.mr,
            auditor_num: item.auditor_num,
            auditee_num: item.auditee_num,
            mr_num: item.mr_num,
          }));

          setRowsData(AuditDetails);
          console.log(AuditDetails);
          setLoading(false);
        }, 1000);
      });
  };

  const handleModalDetails = (id, branch, dept) => {
    setModalDetails([]);
    const Proceed = {
      json_type: "get obs data",
      audit_id: id,
      branch: branch,
      dept: dept,
      emp_no: sessionStorage.getItem("emp_no"),
    };
    axios
      .post(baseURL, JSON.stringify(Proceed), {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      })
      .then((response) => {
        console.log(response.data);
        setModalDetails(JSON.parse(response.data));
        setOpen(true);
        console.log(JSON.parse(response.data));
      });
  };
  const closeModaldtetail = () => {
    setOpen(false);
    handleAduitorreload(year, auditId);
  };

  const toggleTableAuditee = (index, audit_id, branch, dept, refresh) => {
    setRowsDataTable([]);
    var takeServercall = false;

    const newShowTables = [...showTables];
    newShowTables[index] = !newShowTables[index];
    setShowTables(newShowTables);

    if (refresh === "1" || !rowsDataTable[index]) {
      takeServercall = true;
    }

    if (takeServercall === true) {
      const Proceed = {
        json_type: "get obs data",
        audit_id: audit_id,
        branch: branch,
        dept: dept,
        emp_no: sessionStorage.getItem("emp_no"),
      };
      axios
        .post(baseURL, JSON.stringify(Proceed), {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        })
        .then((response) => {
          console.log(response.data);
          const newChildTableData = [...rowsDataTable];
          let TableShowDetails = JSON.parse(response.data).data.map((item) => ({
            clasref: item.clas_ref,
            obs: item.obs,
            obs_id: item.obs_id,
            status: item.status,
            flag: item.flag,
            edit: item.edit,
          }));

          newChildTableData[index] = TableShowDetails;
          setRowsDataTable(newChildTableData);
          console.log(TableShowDetails);
        });
    }
  };
  const toggleTableAuditor = (index, audit_id, branch, dept, refresh) => {
    setRowsDataTable([]);
    // alert("clicked");
    var takeServercall = false;

    if (refresh === "1" || !rowsDataTable[index]) {
      const newShowTables = [...showTablesAuditor];
      newShowTables[index] = !newShowTables[index];
      setshowTablesAuditor(newShowTables);
      if (!rowsDataTable[index]) {
        takeServercall = true;
      } else {
        takeServercall = true;
      }
    } else {
      takeServercall = true;
    }

    if (takeServercall === true) {
      const Proceed = {
        json_type: "get obs data from auditor",
        audit_id: audit_id,
        branch: branch,
        dept: dept,
      };
      axios
        .post(baseURL, JSON.stringify(Proceed), {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        })
        .then((response) => {
          console.log(response.data);
          const newChildTableData = [...rowsDataTable];
          let TableShowDetails = JSON.parse(response.data).data.map((item) => ({
            clasref: item.clas_ref,
            obs: item.obs,
            obs_id: item.obs_id,
            status: item.status,
            flag: item.flag,
          }));

          newChildTableData[index] = TableShowDetails;
          setRowsDataTable(newChildTableData);
          console.log(TableShowDetails);
        });
    }
  };

  const toggleMrDetails = (index, audit_id, branch, dept, refresh) => {
    setRowsDataTable([]);

    var takeServercall = false;
    if (refresh === "1" || !rowsDataTable[index]) {
      const newShowTables = [...showTablesMrdetail];
      newShowTables[index] = !newShowTables[index];
      setshowTableMrDetail(newShowTables);
      if (!rowsDataTableMr[index]) {
        takeServercall = true;
      }
    } else {
      takeServercall = true;
    }

    if (takeServercall === true) {
      const Proceed = {
        json_type: "get obs data",
        audit_id: audit_id,
        branch: branch,
        dept: dept,
        emp_no: sessionStorage.getItem("emp_no"),
      };
      axios
        .post(baseURL, JSON.stringify(Proceed), {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        })
        .then((response) => {
          console.log(response.data);
          const newChildTableData = [...rowsDataTableMr];
          let TableShowDetails = JSON.parse(response.data).data.map((item) => ({
            clasref: item.clas_ref,
            obs: item.obs,
            obs_id: item.obs_id,
            status: item.status,
            flag: item.flag,
          }));

          newChildTableData[index] = TableShowDetails;
          setRowsDataTableMr(newChildTableData);
          console.log(TableShowDetails);
        });
    }
  };
  const toggleAuditeeViewFinal = (index, audit_id, branch, dept, refresh) => {
    // setAuditeeViewFinalrows([]);
    var takeServercall = false;
    if (refresh === "1" || !rowsDataTable[index]) {
      const newShowTables = [...showTableAuditeeView];
      newShowTables[index] = !newShowTables[index];
      setShowTableAudieeView(newShowTables);
      if (!AuditeeViewFinalrows[index]) {
        takeServercall = true;
      }
    } else {
      takeServercall = true;
    }

    if (takeServercall === true) {
      const Proceed = {
        json_type: "get obs data",
        audit_id: audit_id,
        branch: branch,
        dept: dept,
        emp_no: sessionStorage.getItem("emp_no"),
      };
      axios
        .post(baseURL, JSON.stringify(Proceed), {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        })
        .then((response) => {
          console.log(response.data);
          const newChildTableData = [...AuditeeViewFinalrows];
          let TableShowDetails = JSON.parse(response.data).data.map((item) => ({
            clasref: item.clas_ref,
            obs: item.obs,
            obs_id: item.obs_id,
            status: item.status,
            flag: item.flag,
          }));

          newChildTableData[index] = TableShowDetails;
          setAuditeeViewFinalrows(newChildTableData);
          console.log(TableShowDetails);
        });
    }
  };

  const toggleAuditorViewFinal = (index, audit_id, branch, dept, refresh) => {
    // setAuditeeViewFinalrows([]);
    var takeServercall = false;
    if (refresh === "1" || !rowsDataTable[index]) {
      const newShowTables = [...showTableAuditorView];
      newShowTables[index] = !newShowTables[index];
      setShowTableAudiorView(newShowTables);
      if (!showTableAuditorView[index]) {
        takeServercall = true;
      }
    } else {
      takeServercall = true;
    }

    if (takeServercall === true) {
      const Proceed = {
        json_type: "get obs data",
        audit_id: audit_id,
        branch: branch,
        dept: dept,
        emp_no: sessionStorage.getItem("emp_no"),
      };
      axios
        .post(baseURL, JSON.stringify(Proceed), {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        })
        .then((response) => {
          console.log(response.data);
          const newChildTableData = [...showTableAuditorView];
          let TableShowDetails = JSON.parse(response.data).data.map((item) => ({
            clasref: item.clas_ref,
            obs: item.obs,
            obs_id: item.obs_id,
            status: item.status,
            flag: item.flag,
          }));

          newChildTableData[index] = TableShowDetails;
          setAuditorViewFinalrows(newChildTableData);
          console.log(TableShowDetails);
        });
    }
  };

  const toggleMrViewFinal = (index, audit_id, branch, dept, refresh) => {
    // setAuditeeViewFinalrows([]);
    var takeServercall = false;
    if (refresh === "1" || !rowsDataTable[index]) {
      const newShowTables = [...showTableMrView];
      newShowTables[index] = !newShowTables[index];
      setShowTableMrView(newShowTables);
      if (!showTableMrView[index]) {
        takeServercall = true;
      }
    } else {
      takeServercall = true;
    }

    if (takeServercall === true) {
      const Proceed = {
        json_type: "get obs data",
        audit_id: audit_id,
        branch: branch,
        dept: dept,
        emp_no: sessionStorage.getItem("emp_no"),
      };
      axios
        .post(baseURL, JSON.stringify(Proceed), {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        })
        .then((response) => {
          console.log(response.data);
          const newChildTableData = [...showTableMrView];
          let TableShowDetails = JSON.parse(response.data).data.map((item) => ({
            clasref: item.clas_ref,
            obs: item.obs,
            obs_id: item.obs_id,
            status: item.status,
            flag: item.flag,
          }));

          newChildTableData[index] = TableShowDetails;
          setMrViewFinalrows(newChildTableData);

          console.log(TableShowDetails);
        });
    }
  };

  const filteredData = rowsData.filter((item) => {
    // Convert all property values to strings and search for the search term
    const itemValues = Object.values(item).map((value) =>
      String(value).toLowerCase()
    );
    return itemValues.some((value) => value.includes(searchTerm.toLowerCase()));
  });

  const handleChangePage = (e, newPage) => {
    setPage(newPage);
    setShowTables([]);
    setshowTableMrDetail([]);
    setShowTableAudieeView([]);
  };
  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(e.target.value);
    setPage(0);
  };

  const handleChangeYear = (e) => {
    setYear(e);
    setPage(0);
  };

  const handleChangeAuditId = (value) => {
    setAuditId(value);

    setPage(0);
  };
  const handlePdfRender = (audit_id, branch, dept, auditee, auditor, date) => {
    const Proceed = {
      json_type: "get obs data",
      audit_id: audit_id,
      branch: branch, // Swapped position of branch
      dept: dept,
      emp_no: sessionStorage.getItem("emp_no"),
    };

    axios
      .post(baseURL, JSON.stringify(Proceed), {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      })
      .then((response) => {
        console.log(response.data);

        const TableShowDetails = JSON.parse(response.data).data.map((item) => ({
          clasref: item.clas_ref,
          obs: item.obs,
          obs_id: item.obs_id,
          status: item.status,
          flag: item.flag,
        }));

        setTableData(TableShowDetails);
        console.log(TableShowDetails);

        // Generate PDF after data is fetched and tableData state is updated
        const doc = new jsPDF();
        // Add title "Audit Observation Sheet"
        const title = "Audit Observation Sheet";
        const titleFontSize = 18;
        const titleX = doc.internal.pageSize.width / 2; // Center title horizontally
        const titleY = 12; // 15mm from top
        doc.setFontSize(titleFontSize);
        doc.setTextColor("#336699");
        doc.text(titleX, titleY, title, { align: "center" });

        // Add horizontal line below the title
        const lineY = titleY + 5; // Adjust the position of the line
        const lineWidth = title.length * titleFontSize * 0.45; // Adjust line width as needed
        doc.setLineWidth(0.5);
        doc.line(titleX - lineWidth / 2, lineY, titleX + lineWidth / 2, lineY);

        // Define additional text sections
        const AuditNo = `Audit No: ${audit_id}`;
        const AuditorText = `Auditor: ${auditor}`;
        const DepartmentText = `Department: ${dept}`;
        const AuditeeText = `Auditee: ${auditee}`;
        const DateText = `Date: ${date}`; // Updated position of date
        const BranchText = `Branch: ${branch}`; // Updated position of branch

        const textFontSize = 12;
        const textX = 10; // Adjust the x position as needed
        const lineHeight = 4; // Adjust the line height as needed
        let textY = titleY + lineHeight * 3; // Initial Y position for the first line of text

        // Add Audit No section
        doc.setFontSize(textFontSize);
        doc.text(AuditNo, textX, textY, { lineHeight: lineHeight });

        // Add Auditor section
        const spaceBetweenAuditNoAndAuditor = 110; // Adjust as needed
        const auditorX = textX + spaceBetweenAuditNoAndAuditor;
        doc.text(AuditorText, auditorX, textY, { lineHeight: lineHeight });

        // Add Department section
        textY += lineHeight * 2; // Move to the next line
        doc.text(DepartmentText, textX, textY, { lineHeight: lineHeight });

        // Add Auditee section
        const spaceBetweenDepartmentAndAuditee = 110; // Adjust as needed
        const auditeeX = textX + spaceBetweenDepartmentAndAuditee;
        doc.text(AuditeeText, auditeeX, textY, { lineHeight: lineHeight });

        // Add Branch section
        textY += lineHeight * 2;
        doc.text(BranchText, textX, textY, { lineHeight: lineHeight });
        const extraSpaceTextTable = 10; // Adjust the space as needed
        const tableHeadersY = textY + extraSpaceTextTable;
        // Add Date section
        const spaceBetweenBranchAndDate = 110; // Adjust as needed
        const DateX = textX + spaceBetweenBranchAndDate;
        doc.text(DateText, DateX, textY, { lineHeight: lineHeight });

        // Set custom width for the "Observation" column
        const observationWidth = 300; // Adjust the width as needed
        doc.autoTable({
          head: [["ClassRef", "Observation", "Status"]], // Adjust column headers
          startY: tableHeadersY, // Start table from adjusted position
          body: TableShowDetails.map((row) => [
            row.clasref,
            row.obs,
            row.status,
          ]),
          columnWidth: [null, observationWidth, null], // Set custom width for the "Observation" column
          styles: {
            cellPadding: 3, // Padding for each cell
            valign: "middle", // Vertical alignment for all cells
            lineWidth: 0.5, // Border line width for all cells
            lineColor: [0, 0, 0], // Border color for all cells
          },
          drawRow: function (row, data) {
            // Function to draw the bottom border for each row
            doc.line(
              data.cursor.x,
              data.cursor.y,
              data.cursor.x + data.table.width,
              data.cursor.y
            );
          },
        });

        // Add footer table
        doc.autoTable({
          head: [["Status", "Description"]],
          body: [
            ["NC", "Non-conformance"],
            ["O+", "Positive Observation"],
            ["OI", "Opportunity for Improvement"],
            ["O-", "Negative Observation"],
          ],
          startY: doc.autoTable.previous.finalY + 8,
          theme: "grid",
          styles: {
            fontSize: 12,
            fontStyle: "normal",
            cellPadding: 3, // Padding for each cell
            valign: "middle", // Vertical alignment for all cells
            halign: "center", // Horizontal alignment for all cells
            lineWidth: 0.5, // Border line width for all cells
            lineColor: [0, 0, 0], // Border color for all cells
          },
          headStyles: { fillColor: [0, 119, 179] },
          footStyles: { fillColor: [230, 230, 230] },
        });

        // Calculate the Y position to start extra text
        const extraTextStartY = doc.autoTable.previous.finalY + 10; // Add extra space below footer table
        textY = extraTextStartY;

        // Define additional text sections
        const AuditorExtraText = `Auditor: ${auditor}`;
        const AuditeeExtraText = `Auditee: ${auditee}`;

        const textFontSizeExtra = 12;
        const textXExtra = 10; // Adjust the x position as needed
        const lineHeight3 = 4; // Adjust the line height as needed

        // Add Auditor section
        doc.setFontSize(textFontSize);
        doc.text(AuditorExtraText, textXExtra, textY, {
          lineHeight: lineHeight3,
        });

        // Add Auditee section
        const spaceBetweenAuditorExtraTextAndAuditeeExtraText = 110; // Adjust as needed
        const auditorXX =
          textXExtra + spaceBetweenAuditorExtraTextAndAuditeeExtraText;
        doc.text(AuditeeExtraText, auditorXX, textY, {
          lineHeight: lineHeight3,
        });

        doc.save("Audit Observation Sheet.pdf");
        setOpenPdf(true);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  };

  useEffect(() => {
    getAuditId(year);
  }, [year]);

  useEffect(() => {
    handleAduitorreload(year, auditId);
  }, [year, auditId]);
  useEffect(() => {
    toggleTableAuditee();
    toggleTableAuditor();
    toggleMrDetails();
    toggleAuditeeViewFinal();
  }, []);

  return (
    <React.Fragment>
      <AuditNavBar />
      {loading && <LoadingProgress />}

      <Modal open={open} style={{ marginTop: "1rem", overflow: "auto" }}>
        <Box sx={style} style={{ overflow: "auto" }}>
          <IconButton size="large" onClick={closeModaldtetail}>
            <CloseIcon fontSize="large" sx={styleIcon} />
          </IconButton>

          <AuditeeDetails data={modalDetails} handleclose={closeModaldtetail} />
        </Box>
      </Modal>

      <Grid
        item
        xs={12}
        md={12}
        lg={12}
        sx={{ marginLeft: "1.3rem", marginRight: "1.3rem" }}
      >
        <Paper elevation={4} sx={{ padding: 1 }}>
          <Grid container item xs={12} md={12} lg={12}>
            <Grid
              container
              justifyContent="center"
              alignContent="center"
              alignItems="center"
              spacing={2}
            >
              <Grid item xs={12} md={6} lg={3} sx={{ paddingLeft: "1rem" }}>
                <FormControl sx={{ width: "100%" }}>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      slotProps={{
                        textField: {
                          InputProps: {
                            disableUnderline: true,
                          },

                          variant: "standard",
                          sx: {
                            width: "30%",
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
                      value={year}
                      onChange={(newYear) => {
                        handleChangeYear(newYear);
                      }}
                    />
                  </LocalizationProvider>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6} lg={3}>
                <FormControl variant="standard">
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
              <Grid
                item
                xs={12}
                md={6}
                lg={3}
                sx={{
                  fontFamily: "Times New Roman",
                  fontSize: "1.3rem",
                }}
              >
                IQA : {auditIdnum}
              </Grid>
              <Grid item xs={12} md={6} lg={3}>
                <TextField
                  type="text"
                  variant="standard"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setPage(0); // Set page to 0 when search term changes
                  }}
                  placeholder="Search....."
                  autoComplete="off"
                  style={{
                    width: "80%",
                    height: "45px",

                    marginRight: "2rem",
                    border: " 3px solid #003366",
                    borderRadius: "20px",
                    color: "#000000",
                    padding: "5px 15px",
                  }}
                  InputProps={{
                    disableUnderline: true,
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton>
                          <SearchIcon
                            style={{
                              width: "1.5em",
                              height: "1.5em",
                              color: "#003366",
                            }}
                          />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  inputProps={{ style: { fontSize: "1.3rem" } }}
                />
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
        sx={{
          paddingLeft: "1.3rem",
          paddingRight: "1.3rem",
          marginTop: "1rem",
          marginBottom: "5rem",
        }}
      >
        <Paper elevation={2}>
          <TableContainer style={{ maxHeight: 800 }}>
            <Table stickyHeader sx={{ width: "100%" }}>
              <TableHead>
                <TableRow>
                  {Columns &&
                    Columns.map((item) => (
                      <StyledTableCell
                        key={item.label}
                        align={item.align}
                        style={{
                          width: item.width,
                          fontFamily: "Times New Roman",
                          fontSize: "1.5rem",
                        }}
                      >
                        {item.label}
                      </StyledTableCell>
                    ))}
                </TableRow>
              </TableHead>
              {filteredData.length === 0 ? (
                <TableBody>
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      sx={{
                        fontSize: "1.8rem",
                        textAlign: "center",
                        fontFamily: "Times New Roman",
                        color: "red",
                        letterSpacing: 1.5,
                      }}
                    >
                      No Data is Available
                    </TableCell>
                  </TableRow>
                </TableBody>
              ) : (
                <React.Fragment>
                  {filteredData &&
                    filteredData
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((row, parentId) => {
                        return (
                          <TableBody key={parentId}>
                            <TableRow>
                              <TableCell
                                style={{
                                  textAlign: "left",
                                  width: "6%",
                                  fontSize: "1.15rem",
                                  fontFamily: "Times New Roman",
                                  borderBottom:
                                    "1px solid rgb(63, 114, 175,0.3)",
                                }}
                              >
                                {row.date}
                              </TableCell>
                              <TableCell
                                style={{
                                  textAlign: "left",
                                  width: "10%",
                                  fontSize: "1.15rem",
                                  fontFamily: "Times New Roman",
                                  borderBottom:
                                    "1px solid rgb(63, 114, 175,0.3)",
                                }}
                              >
                                {row.branch}
                              </TableCell>

                              <TableCell
                                style={{
                                  textAlign: "left",
                                  width: "13%",
                                  fontSize: "1.25rem",
                                  fontFamily: "Times New Roman",
                                  borderBottom:
                                    "1px solid rgb(63, 114, 175,0.3)",
                                }}
                              >
                                {row.dept}
                              </TableCell>

                              <TableCell
                                style={{
                                  textAlign: "left",
                                  width: "11%",
                                  fontSize: "1.25rem",
                                  fontFamily: "Times New Roman",
                                  borderBottom:
                                    "1px solid rgb(63, 114, 175,0.3)",
                                }}
                              >
                                {row.from_time} - {row.to_time}
                              </TableCell>

                              <TableCell
                                style={{
                                  textAlign: "left",
                                  width: "19%",
                                  fontSize: "1.2rem",
                                  fontFamily: "Times New Roman",
                                  borderBottom:
                                    "1px solid rgb(63, 114, 175,0.3)",

                                  whiteSpace: "nowrap",
                                }}
                              >
                                {row.auditor}

                                {row.auditor_num === "1" ? (
                                  <Button
                                    style={{
                                      padding: 0,
                                      float: "right",
                                    }}
                                  >
                                    {row.obs_start == "2" ||
                                    row.obs_start == "4" ? (
                                      <CheckCircleIcon
                                        style={{ color: "green" }}
                                        onClick={() => {
                                          setShowTableAudieeView([]);
                                          setshowTableMrDetail([]);
                                          toggleAuditorViewFinal(
                                            parentId,
                                            row.audit_id,
                                            row.branch,
                                            row.dept,
                                            "1",
                                            "Auditor"
                                          );
                                        }}
                                      />
                                    ) : (
                                      <React.Fragment>
                                        {row.obs_start == "1" ? (
                                          <RadioButtonChecked
                                            style={{ color: "red" }}
                                            onClick={(e) => {
                                              handleModalDetails(
                                                row.audit_id,
                                                row.branch,
                                                row.dept
                                              );
                                            }}
                                          />
                                        ) : (
                                          <RadioButtonChecked
                                            style={{ color: "red" }}
                                            onClick={(e) => {
                                              setShowTables([]);
                                              setshowTableMrDetail([]);
                                              setShowTableAudieeView([]);
                                              toggleTableAuditor(
                                                parentId,
                                                row.audit_id,
                                                row.branch,
                                                row.dept,
                                                "1"
                                              );
                                            }}
                                          />
                                        )}
                                      </React.Fragment>
                                    )}
                                  </Button>
                                ) : (
                                  <Button
                                    disabled
                                    style={{ padding: 0, float: "right" }}
                                  >
                                    {row.obs_start == "2" ||
                                    row.obs_start == "4" ? (
                                      <CheckCircleIcon />
                                    ) : (
                                      <React.Fragment>
                                        {row.obs_start == "1" ? (
                                          <RadioButtonChecked
                                            style={{ color: "red" }}
                                          />
                                        ) : (
                                          <RadioButtonChecked
                                            style={{ color: "red" }}
                                          />
                                        )}
                                      </React.Fragment>
                                    )}
                                  </Button>
                                )}
                              </TableCell>
                              <TableCell
                                style={{
                                  textAlign: "left",
                                  width: "20%",
                                  fontSize: "1.2rem",
                                  fontFamily: "Times New Roman",
                                  whiteSpace: "nowrap",
                                  borderBottom:
                                    "1px solid rgb(63, 114, 175,0.3)",
                                }}
                              >
                                {row.auditee}

                                {row.auditee_num === "1" ? (
                                  <Button
                                    style={{ padding: 0, float: "right" }}
                                  >
                                    {row.auditee_start == "0" ? (
                                      <RadioButtonUncheckedIcon />
                                    ) : (
                                      <React.Fragment>
                                        {row.auditee_start == "1" ? (
                                          <RadioButtonChecked
                                            style={{ color: "red" }}
                                            onClick={(e) => {
                                              setshowTablesAuditor([]);
                                              setshowTableMrDetail([]);
                                              toggleTableAuditee(
                                                parentId,
                                                row.audit_id,
                                                row.branch,
                                                row.dept,
                                                "1"
                                              );
                                            }}
                                          />
                                        ) : (
                                          <CheckCircleIcon
                                            style={{ color: "green" }}
                                            onClick={(e) => {
                                              setShowTableAudiorView([]);
                                              setShowTableMrView([]);
                                              toggleAuditeeViewFinal(
                                                parentId,
                                                row.audit_id,
                                                row.branch,
                                                row.dept,
                                                "1"
                                              );
                                            }}
                                          />
                                        )}
                                      </React.Fragment>
                                    )}
                                  </Button>
                                ) : (
                                  <Button
                                    disabled
                                    style={{ padding: 0, float: "right" }}
                                  >
                                    {row.auditee_start == "0" ? (
                                      <RadioButtonUncheckedIcon />
                                    ) : (
                                      <React.Fragment>
                                        {row.auditee_start == "1" ? (
                                          <RadioButtonChecked />
                                        ) : (
                                          <CheckCircleIcon
                                            style={{ color: "green" }}
                                          />
                                        )}
                                      </React.Fragment>
                                    )}
                                  </Button>
                                )}
                              </TableCell>
                              <TableCell
                                style={{
                                  textAlign: "left",
                                  width: "21%",
                                  fontSize: "1.2rem",
                                  fontFamily: "Times New Roman",
                                  whiteSpace: "nowrap",
                                  borderBottom:
                                    "1px solid rgb(63, 114, 175,0.3)",
                                }}
                              >
                                {row.mr}

                                {row.mr_num === "1" ? (
                                  <Button
                                    style={{ padding: 0, float: "right" }}
                                  >
                                    {row.mr_start == "0" ? (
                                      <RadioButtonUncheckedIcon />
                                    ) : (
                                      <React.Fragment>
                                        {row.mr_start == "1" ? (
                                          <RadioButtonChecked
                                            onClick={(e) => {
                                              setShowTableAudieeView([]);
                                              setShowTableAudiorView([]);
                                              toggleMrDetails(
                                                parentId,
                                                row.audit_id,
                                                row.branch,
                                                row.dept,
                                                "1"
                                              );
                                            }}
                                          />
                                        ) : (
                                          <CheckCircleIcon
                                            style={{ color: "green" }}
                                            onClick={(e) => {
                                              setShowTableAudiorView([]);
                                              setShowTableAudieeView([]);
                                              toggleMrViewFinal(
                                                parentId,
                                                row.audit_id,
                                                row.branch,
                                                row.dept,
                                                "1"
                                              );
                                            }}
                                          />
                                        )}
                                      </React.Fragment>
                                    )}
                                  </Button>
                                ) : (
                                  <Button
                                    disabled
                                    style={{ padding: 0, float: "right" }}
                                  >
                                    {row.mr_start == "0" ? (
                                      <RadioButtonUncheckedIcon />
                                    ) : (
                                      <React.Fragment>
                                        {row.mr_start == "1" ? (
                                          <RadioButtonChecked />
                                        ) : (
                                          <CheckCircleIcon />
                                        )}
                                      </React.Fragment>
                                    )}
                                  </Button>
                                )}
                              </TableCell>

                              <TableCell>
                                {row.mr_start == "1" || row.mr_start == "0" ? (
                                  <IconButton disabled>
                                    <PictureAsPdfIcon
                                      sx={{
                                        width: "1.5em",
                                        height: "1.5em",
                                      }}
                                    />
                                  </IconButton>
                                ) : (
                                  <IconButton>
                                    <PictureAsPdfIcon
                                      onClick={() => {
                                        handlePdfRender(
                                          row.audit_id,
                                          row.branch,
                                          row.dept,
                                          row.auditee,
                                          row.auditor,
                                          row.date
                                        );
                                      }}
                                      sx={{
                                        width: "1.5em",
                                        height: "1.5em",
                                        color: "#003366",
                                      }}
                                    />
                                  </IconButton>
                                )}
                              </TableCell>
                            </TableRow>

                            {showTables[parentId] && (
                              <TableRow>
                                <TableCell colSpan={7}>
                                  <SubTable
                                    rowsData={rowsDataTable[parentId]}
                                    audit_id={row.audit_id}
                                    branch={row.branch}
                                    dept={row.dept}
                                    index={parentId}
                                    year={year}
                                    auditee={row.auditee}
                                    editFlags={rowsData.map(
                                      (row) => row.editFlag
                                    )}
                                    auditeetablerefresh={handleAduitorreload}
                                    AduditeTableviewprops={(e) => {
                                      toggleTableAuditee(
                                        parentId,
                                        row.audit_id,
                                        row.branch,
                                        row.dept,
                                        "2"
                                      );
                                    }}
                                  />
                                </TableCell>
                              </TableRow>
                            )}
                            {showTablesAuditor[parentId] && (
                              <TableRow>
                                <TableCell
                                  colSpan={7}
                                  // sx={{
                                  //   paddingLeft: "10rem",
                                  //   paddingRight: "10rem",
                                  // }}
                                >
                                  <AuditorReportDetail
                                    rowsData={rowsDataTable[parentId]}
                                    year={year}
                                    audit_id={row.audit_id}
                                    branch={row.branch}
                                    dept={row.dept}
                                    auditee_name={row.auditee}
                                    date={row.date}
                                    auditorviewrefresh={handleAduitorreload}
                                    AuditorTableviewprops={(e) => {
                                      toggleTableAuditor(
                                        parentId,
                                        row.audit_id,
                                        row.branch,
                                        row.dept,
                                        "2"
                                      );
                                    }}
                                  />
                                </TableCell>
                              </TableRow>
                            )}

                            {showTablesMrdetail[parentId] && (
                              <TableRow>
                                <TableCell
                                  colSpan={7}
                                  // sx={{
                                  //   paddingLeft: "1rem",
                                  //   paddingRight: "1rem",
                                  // }}
                                >
                                  <MrDetail
                                    rowsData={rowsDataTableMr[parentId]}
                                    audit_id={row.audit_id}
                                    branch={row.branch}
                                    dept={row.dept}
                                    auditee_name={row.auditee}
                                    index={parentId}
                                    year={year}
                                    auditeetablerefresh={handleAduitorreload}
                                    AduditeTableviewprops={(e) => {
                                      toggleMrDetails(
                                        parentId,
                                        row.audit_id,
                                        row.branch,
                                        row.dept,
                                        "2"
                                      );
                                    }}
                                  />
                                </TableCell>
                              </TableRow>
                            )}

                            {showTableAuditeeView[parentId] && (
                              <TableRow>
                                <TableCell colSpan={7}>
                                  <AuditeeViewFinal
                                    rowsData={AuditeeViewFinalrows[parentId]}
                                    audit_id={row.audit_id}
                                    branch={row.branch}
                                    dept={row.dept}
                                    auditee_name={row.auditee}
                                    index={parentId}
                                    year={year}
                                    auditeetablerefresh={handleAduitorreload}
                                    AduditeTableviewprops={(e) => {
                                      toggleAuditeeViewFinal(
                                        parentId,
                                        row.audit_id,
                                        row.branch,
                                        row.dept,
                                        "2"
                                      );
                                    }}
                                  />
                                </TableCell>
                              </TableRow>
                            )}

                            {showTableAuditorView[parentId] && (
                              <TableRow>
                                <TableCell colSpan={7}>
                                  <AuditeeViewFinal
                                    rowsData={AuditorViewFinalrows[parentId]}
                                    audit_id={row.audit_id}
                                    branch={row.branch}
                                    dept={row.dept}
                                    auditee_name={row.auditee}
                                    index={parentId}
                                    year={year}
                                    auditeetablerefresh={handleAduitorreload}
                                    AduditeTableviewprops={(e) => {
                                      toggleAuditorViewFinal(
                                        parentId,
                                        row.audit_id,
                                        row.branch,
                                        row.dept,
                                        "2"
                                      );
                                    }}
                                  />
                                </TableCell>
                              </TableRow>
                            )}
                            {showTableMrView[parentId] && (
                              <TableRow>
                                <TableCell colSpan={7}>
                                  <AuditeeViewFinal
                                    rowsData={MrViewFinalrows[parentId]}
                                    audit_id={row.audit_id}
                                    branch={row.branch}
                                    dept={row.dept}
                                    auditee_name={row.auditee}
                                    index={parentId}
                                    year={year}
                                    auditeetablerefresh={handleAduitorreload}
                                    showReportsColumn={
                                      showTableMrView[parentId]
                                    }
                                    AduditeTableviewprops={(e) => {
                                      toggleMrViewFinal(
                                        parentId,
                                        row.audit_id,
                                        row.branch,
                                        row.dept,
                                        "2"
                                      );
                                    }}
                                  />
                                </TableCell>
                              </TableRow>
                            )}

                            {/* {emptyRows > 0 && (
                            <TableRow style={{ height: 61.67 * emptyRows }}>
                             
                            </TableRow>
                          )} */}
                          </TableBody>
                        );
                      })}
                </React.Fragment>
              )}
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[10, 20, 30]}
            component="div"
            count={filteredData.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Paper>
      </Grid>
      {openPdf ? (
        <Grid
          item
          xs={12}
          sx={{ height: "100%", marginTop: "1rem" }}
          className="center"
        >
          <div
            id="pdf-container"
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              marginLeft: "14%",
            }}
          >
            <iframe
              id="pdf-iframe"
              title="Generated PDF"
              width="1200"
              height="790px"
              frameBorder="0"
              style={{ borderRadius: 20 }}
            ></iframe>
          </div>
        </Grid>
      ) : (
        ""
      )}
    </React.Fragment>
  );
};

export default AuditorDash;
