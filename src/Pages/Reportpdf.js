import React, { useEffect, useState } from "react";
import {
  Page,
  Text,
  Document,
  PDFViewer,
  PDFDownloadLink,
} from "@react-pdf/renderer";
import axios from "axios";
import { Button } from "@mui/material";

const styles = {
  page: {
    flexDirection: "column",
    backgroundColor: "#ffffff",
    padding: 20,
  },
};

const Reportpdf = ({ formData }) => {
  return (
    <PDFViewer width="1000" height="1000" position="relative">
      <Document>
        <Page size="A4" style={styles.page}>
          <view style={{ marginTop: "30px" }}>
            <view style={{ width: "100%", height: "130px" }}>
              <Text
                style={{
                  fontSize: 14,
                  color: "black",
                  textAlign: "center",
                  textDecoration: "underline",
                }}
              >
                INTERNAL AUDIT NON-CONFORMANCE/NEGATIVE OBSERVATION REPORT
              </Text>
              <Text
                style={{
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "black",
                  marginLeft: "10px",
                  marginTop: "25px",
                }}
              >
                Audit Reference:
              </Text>
              <Text
                style={{
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "black",
                  marginLeft: "10px",
                  marginTop: "20px",
                }}
              >
                Auditor:
              </Text>
              <Text
                style={{
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "black",
                  marginLeft: "10px",
                  marginTop: "5px",
                }}
              >
                Function Audited:
              </Text>
              <Text
                style={{
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "black",
                  marginLeft: "300px",
                  marginTop: "-65px",
                }}
              >
                Audit Date:
              </Text>
              <Text
                style={{
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "black",
                  marginLeft: "295px",
                  marginTop: "20px",
                }}
              >
                {" "}
                Auditee:
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: "black",
                  marginLeft: "120px",
                  marginTop: "-55px",
                }}
              >
                {formData.audit_id}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: "black",
                  marginLeft: "370px",
                  marginTop: "-7px",
                }}
              >
                {formData.date}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: "black",
                  marginLeft: "125px",
                  marginTop: "36px",
                }}
              >
                {formData.dept} - {formData.branch}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: "black",
                  marginLeft: "360px",
                  marginTop: "-27.5px",
                }}
              >
                {formData.auditee_name} - {formData.auditee_no}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: "black",
                  marginLeft: "65px",
                  marginTop: "-19px",
                }}
              >
                {formData.auditor_name} - {formData.auditor_no}
              </Text>
            </view>
            <view
              style={{
                border: 1,
                width: "100%",
                height: "120px",
                borderBottom: "none",
              }}
            >
              <Text
                style={{
                  //fontFamily: "sans-serif",
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "black",
                  marginLeft: "10px",
                  marginTop: "5px",
                }}
              >
                Details of Non-Conformity Observed:
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  marginLeft: "40px",
                }}
              >
                {formData.obs}
              </Text>
            </view>
            <view
              style={{
                margin: "-1px",
                marginLeft: 0,
                border: 1,
                width: "100%",
                height: "30px",
                borderTop: "none",
                borderBottom: "none",
              }}
            >
              <Text
                style={{
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "black",
                  marginLeft: "10px",
                  marginTop: "5px",
                }}
              >
                ISO Clause Reference:
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: "black",
                  marginLeft: "160px",
                  marginTop: "-13px",
                }}
              >
                {formData.clas_ref}
              </Text>
            </view>
            <view
              style={{
                border: 1,
                width: "100%",
                height: "90px",
                borderBottom: "none",
              }}
            >
              <Text
                style={{
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "black",
                  marginLeft: "10px",
                  marginTop: "5px",
                }}
              >
                Correction:
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: "black",
                  marginLeft: "40px",
                }}
              >
                {formData.corr}
              </Text>
            </view>
            <view
              style={{
                border: 1,
                width: "100%",
                height: "90px",
                borderBottom: "none",
              }}
            >
              <Text
                style={{
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "black",
                  marginLeft: "10px",
                  marginTop: "5px",
                }}
              >
                Root Cause:
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: "black",
                  marginLeft: "40px",
                }}
              >
                {formData.root_cls}
              </Text>
            </view>
            <view
              style={{
                border: 1,
                width: "100%",
                height: "90px",
                borderBottom: "none",
              }}
            >
              <Text
                style={{
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "black",
                  marginLeft: "10px",
                  marginTop: "5px",
                }}
              >
                Corrective Action to be taken:
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: "black",
                  marginLeft: "40px",
                }}
              >
                {formData.corr_action}
              </Text>
            </view>
            <view
              style={{
                border: 1,
                width: "100%",
                height: "25px",
                borderBottom: "none",
              }}
            >
              <Text
                style={{
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "black",
                  marginLeft: "10px",
                  marginTop: "5px",
                }}
              >
                Responsibility:
              </Text>
              <Text
                style={{
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "black",
                  marginLeft: "350px",
                  marginTop: "-16px",
                }}
              >
                Target Date:
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: "black",
                  marginLeft: "110px",
                  marginTop: "-13px",
                }}
              >
                {formData.auditee_name} - {formData.auditee_no}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: "black",
                  marginLeft: "440px",
                  marginTop: "-13.5px",
                }}
              >
                {formData.tar_date}
              </Text>
            </view>
            <view
              style={{
                border: 1,
                width: "100%",
                height: "25px",
                borderBottom: "none",
              }}
            >
              <Text
                style={{
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "black",
                  marginLeft: "10px",
                  marginTop: "5px",
                }}
              >
                Status of the NC:
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: "black",
                  marginLeft: "125px",
                  marginTop: "-14px",
                }}
              >
                {formData.nc_sts}
              </Text>
            </view>
            <view
              style={{
                border: 1,
                marginTop: -1,
                width: "100%",
                height: "90px",
              }}
            >
              <Text
                style={{
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "black",
                  marginLeft: "10px",
                  marginTop: "5px",
                }}
              >
                Permanent Corrective Action to avoid recurrence:
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: "black",
                  marginLeft: "40px",
                }}
              >
                {formData.per_corr_action}
              </Text>
            </view>
          </view>
        </Page>
      </Document>
    </PDFViewer>
  );
};

export default Reportpdf;
