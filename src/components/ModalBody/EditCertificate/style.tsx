"use client";
import { Box, Button, styled, Typography } from "@mui/material";

const CancelButtonWrapper = styled(Button)(({ theme }) => ({
  fontSize: "16px",

  color: "#000000",
  height: "48px",
  minWidth: "102px",
  textTransform: "capitalize",
  border: "1px solid #D4A017",
}));

const EditCertificateText = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  fontSize: "21px",
  lineHeight: "26.25px",
  color: "inherit",
  textDecoration: "none",
  marginBottom:"10px"
}));

const EditCertificateSubText = styled(Typography)(({ theme }) => ({
  fontWeight: 400,
  fontSize: "16px",
  lineHeight: "19.25px",
  color: "inherit",
  textDecoration: "none",
  opacity: "50%",
}));

const SaveButtonWrapper = styled(Button)(({ theme }) => ({
  fontSize: "16px",

  color: "white",
  height: "48px",
  minWidth: "173px",
  textTransform: "capitalize",
  borderRadius: "5px",
  background: "#D4A017",
  marginLeft: "16px",
  fontWeight: "bold"
}));

const RegenerateQRButtonWrapper = styled(Button)(({ theme }) => ({
  fontSize: "16px",

  color: "#f1f1f1",
  height: "48px",
  minWidth: "190px",
  textTransform: "capitalize",
  borderRadius: "5px",
  background: "#D4A017",
  border: "1px solid #D4A017",
  marginLeft: "16px",
  "& img": {
    marginRight: "20px",
  },
}));

const EditCertificateBodyWrapper = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "700px",
  padding: "38px",
  borderRadius: "20px",
  border: "1px solid #CED3DA",
  backgroundColor: "#FFFFFF",
  [theme.breakpoints.down("md")]: {
    width: "90%",
  },
}));

export {
  EditCertificateText,
  CancelButtonWrapper,
  SaveButtonWrapper,
  EditCertificateSubText,
  RegenerateQRButtonWrapper,
  EditCertificateBodyWrapper,
};
