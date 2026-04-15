"use client";
import { styled, Typography, Box } from "@mui/material";

const CertificateContainer = styled(Box)({
  background: "#1C1C1C",
  color: "#E5E5E5",
  maxWidth: "594px",
  margin: "0 auto",
  padding: "24px",
});

const CertificateWrapper = styled(Box)({
  border: "6px solid #D4A017",
});

const CertificateLabel = styled(Typography)({
  fontSize: "16px",
  fontWeight: "700",
  color: "#E5E5E5",
});


const CertificateTitle = styled(Typography)(({ theme }) => ({
  fontSize: "32px",
  fontWeight: "bold",
  color: "#D4A017",
  [theme.breakpoints.down("sm")]: {
    fontSize: "25px",
  },
}));

const CertificateText = styled(Typography)({
  fontSize: "16px",
  fontWeight: "400",
  color: "#E5E5E5",
});

export {
  CertificateContainer,
  CertificateLabel,
  CertificateText,
  CertificateWrapper,
  CertificateTitle,
};
