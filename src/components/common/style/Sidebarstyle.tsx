"use client";
import {
  styled,
  Drawer,
  Toolbar,
  Typography,
  Button,
  ListItem,
} from "@mui/material";
import MuiAppBar from "@mui/material/AppBar";
import Image from "next/image";

const DrawerWrapper = styled(Drawer)(({ theme }) => ({
  "& .MuiDrawer-paper": {
    backgroundColor: "#1C1C1C",
    color: "white",
    padding: "20px",
    fontWeight: "bold"
  },
}));

const AppBarWrapper = styled(MuiAppBar)(({ theme }) => ({
  background: "#fff",
  color: "#343434",
  display: "flex",
  justifyContent: "space-between",
  flexDirection: "row",
  boxShadow: "none",
  borderBlockEnd: "1px solid #CED3DA"
}));

const LogoImage = styled(Image)(({ theme }) => ({
  margin: "0px 10px",
  width: "80px !important",
  height: "80px !important",
  objectFit: "contain" as const,
  mixBlendMode: "multiply" as const,
  // cursor: "pointer",
  // [theme.breakpoints.down("md")]: {
  //   width: "30px !important",
  //   height: "30px !important",
  //   margin: "0px 6px",
  // },
}));

const SideLogoImage = styled(Image)(({ theme }) => ({
  margin: "0px 10px",
  width: "60px !important",
  height: "60px !important",
  objectFit: "contain" as const,
  mixBlendMode: "multiply" as const,
  cursor: "pointer",
  // [theme.breakpoints.down("md")]: {
  //   width: "30px !important",
  //   height: "30px !important",
  //   margin: "0px 6px",
  // },
}));

const AvtarImage = styled(Image)(({ theme }) => ({
  margin: "0px 10px",
  width: "48px !important",
  height: "48px !important",
  borderRadius:'50%',
  cursor: "pointer",
  [theme.breakpoints.down("md")]: {
    width: "30px !important",
    height: "30px !important",
    margin: "0px 6px",
  },
}));

const ProfileImage = styled(Image)(({ theme }) => ({
  margin: "0px 16px",
  width: "48px",
  height: "48px",
  [theme.breakpoints.down("md")]: {
    width: "30px !important",
    height: "30px !important",
    margin: "0px 8px",
  },
}));

const ToolbarWrapper = styled(Toolbar)(({ theme }) => ({
  justifyContent: "space-between",
  minHeight: "80px !important",
  // maxWidth: "1920px !important",
  paddingLeft: "36px !important",
  paddingRight: "36px !important",
  [theme.breakpoints.down("sm")]: {
    minHeight: "60px !important",
  },
  [theme.breakpoints.down("md")]: {
    paddingLeft: "18px !important",
    paddingRight: "18px !important",
  },
}));

const LogoText = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: "21px",
  lineHeight: "26.25px",
  color: "inherit",
  textDecoration: "none",
  cursor: "pointer",

  [theme.breakpoints.down("md")]: {
    fontSize: "16px !important",
  },
}));

const CertificateButtonWrapper = styled(Button)(({ theme }) => ({
  background: "#D4A017",
  height: "48px",
  //   width: "192px",
  padding: "13px 24px",
  borderRadius: "5px",
  opacity: 1,
  fontSize: "16px",
  fontWeight: 600,
  color: "white"
}));

const LogoutButtonWrapper = styled(Button)(({ theme }) => ({
  background: "transparent",
  fontSize: "16px",
  color: "white",
  padding: "0px",
  textTransform: "capitalize",
  fontWeight: "bold"
}));

const ListItemWrapper = styled(ListItem)(({ theme }) => ({
  marginBottom: "20px",
}));

export {
  DrawerWrapper,
  AppBarWrapper,
  LogoImage,
  SideLogoImage,
  AvtarImage,
  ToolbarWrapper,
  LogoText,
  CertificateButtonWrapper,
  ProfileImage,
  ListItemWrapper,
  LogoutButtonWrapper,
};
