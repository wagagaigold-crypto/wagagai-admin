"use client";
import { Box, styled } from "@mui/material";

const ViewQrBodyWrapper = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  padding: "38px",
  borderRadius: "20px",
  background: "#343434",
  // maxHeight: "95vh",   
   
  [theme.breakpoints.down("md")]: {
    width: "90%",
  },
}));

export { ViewQrBodyWrapper };
