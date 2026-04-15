"use client";
import { Button, styled, Typography } from "@mui/material";

const CancelButtonWrapper = styled(Button)(({ theme }) => ({
  fontSize: "16px",
  color: "#000000",
  height: "48px",
  minWidth: "102px",
  textTransform: "capitalize",
  border: "1px solid #D4A017",
}));

const DeleteButtonWrapper = styled(Button)({
  backgroundColor: "#D4A017",
  color: "white",
  "&:hover": {
    backgroundColor: "#D4A017",
  },
});

const DeleteText = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  fontSize: "21px",
  lineHeight: "26.25px",
  color: "inherit",
  textDecoration: "none",
}));

const DeleteSubText = styled(Typography)(({ theme }) => ({
  fontWeight: 400,
  fontSize: "16px",
  lineHeight: "19.25px",
  color: "inherit",
  textDecoration: "none",
  opacity: "50%",
}));

export { DeleteButtonWrapper, CancelButtonWrapper,DeleteSubText,DeleteText };
