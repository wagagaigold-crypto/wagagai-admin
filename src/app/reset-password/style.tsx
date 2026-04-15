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
  // padding: "150px 250px",
}));

const ImageWrapper = styled(Image)(({ theme }) => ({
  height: "100%",
  width: "100%",
  borderRadius: "0px 20px 20px 0px",
  objectFit: "cover",
  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));

const WelcomeText = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  fontSize: "30px",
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


export {
  LoginButtonWrapper,
  PageWrapper,
  ContainerWrapper,
  ImageWrapper,
  WelcomeText,
  WelcomeMainText,
  WelcomeSubText,

};
