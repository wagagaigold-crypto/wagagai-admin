"use client";
import { Button, styled, Typography } from "@mui/material";

const AddCertificateText = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  fontSize: "21px",
  lineHeight: "26.25px",
  color: "inherit",
  textDecoration: "none",
}));

const CancelButtonWrapper = styled(Button)(({ theme }) => ({
  fontSize: "16px",

  color: "#000000",
  height: "48px",
  minWidth: "102px",
  textTransform: "capitalize",
  border: "1px solid #D4A017",
}));

const SaveButtonWrapper = styled(Button)(({ theme }) => ({
  fontSize: "16px",

  color: "white",
  fontWeight: "bold",
  height: "48px",
  minWidth: "173px",
  textTransform: "capitalize",
  borderRadius: "5px",
  background: "#D4A017",
  marginLeft: "16px",
}));

export { AddCertificateText, CancelButtonWrapper, SaveButtonWrapper };
