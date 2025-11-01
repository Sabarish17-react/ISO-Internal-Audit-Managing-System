import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import React from "react";

const columns = [
  { label: "Date", align: "center", width: "35%" },
  { label: "Branch", align: "center", width: "30%" },
  { label: "Time", align: "center", width: "35%" },
];

const Daywise = (props) => {
  const rowsdayTable = props.data;

  return (
    <div style={{ textAlign: "center" }}>
      <TableContainer>
        <Table
          component={Paper}
          sx={{ width: "100%" }}
          aria-label="customized table"
        >
          <TableHead
            style={{
              backgroundColor: "#BBD2EC",
              fontSize: "1.5rem",
              fontFamily: "Times New Roman",
            }}
          >
            <TableRow>
              {columns &&
                columns.map((item) => (
                  <TableCell
                    key={item.label}
                    align={item.align}
                    style={{ width: item.width, fontSize: "1.2rem" }}
                  >
                    {item.label}
                  </TableCell>
                ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rowsdayTable &&
              rowsdayTable.map((subrows, id) => {
                return (
                  <TableRow>
                    <TableCell
                      sx={{
                        align: "center",
                        fontSize: "1.2rem",
                        width: "35%",
                        paddingLeft: "4rem",
                      }}
                    >
                      {subrows.date}
                    </TableCell>
                    <TableCell
                      sx={{
                        align: "center",
                        fontSize: "1.2rem",
                        width: "30%",
                      }}
                    >
                      {subrows.branch}
                    </TableCell>
                    <TableCell
                      sx={{
                        align: "center",
                        fontSize: "1.2rem",
                        width: "35%",
                        paddingLeft: "2rem",
                      }}
                    >
                      <span>{`${subrows.fromtime}   -   ${subrows.totime}`}</span>
                    </TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default Daywise;
