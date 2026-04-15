"use client";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  styled,
  Typography,
} from "@mui/material";
import Image from "next/image";

const LoginButtonWrapper = styled(Button)(({ theme }) => ({
  fontSize: "16px",
  color: "white",
  height: "48px",
  minWidth: "205px",
  fontWeight: 600,
  width: "205px !important",
  textTransform: "capitalize",
  borderRadius: "5px",
  background: "#D4A017",
  marginTop: "26px",
  [theme.breakpoints.down("sm")]: {
    width: "auto",
    minWidth: "150px",
    maxWidth: "150px",
    margin: "auto"
  },
}));

const PageWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  flexDirection: "column",
  alignItems: "center",
  minHeight: "100vh",
  backgroundImage: "url(/asset/images/login-bg.png)",
  backgroundSize: "cover",
  backgroundPosition: "center",
  padding: "40px",
}));

const ContainerWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "row",
  borderRadius: "20px",
  backgroundColor: "#f1f1f1",
  height: "750px",
  width: "100%",
  maxWidth: "1280px",   // control overall width
  margin: "auto",      // center horizontally
  overflow: "hidden",

  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    maxWidth: "95%",   // take almost full width on mobile
    height: "auto",
  },
}));

const ImageWrapper = styled(Image)(({ theme }) => ({
  height: "100% !important",
  width: "100% !important",
  borderRadius: "0px 20px 20px 0px",
  objectFit: "cover",
  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));

const WelcomeText = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  fontSize: "30px",
  [theme.breakpoints.down("sm")]: {
    fontSize: "21px",
  },
}));

const WelcomeSubText = styled(Typography)(({ theme }) => ({
  fontWeight: 300,
  fontSize: "18px",
  marginBottom: "48px",
}));

const WelcomeMainText = styled("span")(({ theme }) => ({
  fontWeight: "600 !important",
  fontSize: "30px",
  color: "#D4A017",
}));

const CustomFormControlLabel = styled(FormControlLabel)(({ theme }) => ({
  "& .MuiFormControlLabel-label": {
    fontSize: "16px",
    fontWeight: 400,
    fontFamily: "DIN Next, sans-serif",
    opacity: "70%",
    paddingLeft: "5px",
  },
}));

const CustomCheckbox = styled(Checkbox)(({ theme }) => ({
  "&.Mui-checked": {
    "& .MuiCheckbox-svg": {
      fill: "#D4A017",
    },
  },
}));

export {
  LoginButtonWrapper,
  PageWrapper,
  ContainerWrapper,
  ImageWrapper,
  WelcomeText,
  WelcomeMainText,
  WelcomeSubText,
  CustomFormControlLabel,
  CustomCheckbox,
};
