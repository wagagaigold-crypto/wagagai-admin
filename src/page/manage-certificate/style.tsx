"use client";
import {
  Box,
  Button,
  IconButton,
  Popover,
  Popper,
  Stack,
  styled,
  Typography,
} from "@mui/material";
import zIndex from "@mui/material/styles/zIndex";

const IconButtonWrapper = styled(IconButton)(({ theme }) => ({
  borderRadius: "5px ",
  border: "1px solid #CED3DA",
  margin: "5px",
}));

const FilterButtonWrapper = styled(Button)(({ theme }) => ({
  fontSize: "16px",

  color: "#000000",
  height: "48px",
  minWidth: "100px",
  textTransform: "capitalize",
  border: "1px solid #CED3DA",
  "& .separator": {
    height: "22px", // Adjust height based on icon size
    borderLeft: "1px solid #CED3DA",
    marginRight: "8px", // Space between icon and separator
  },
}));

const SearchInputWrapper = styled(Stack)(({ theme }) => ({
  "&:focus": {
    outline: "none",
  },
  borderRadius: "5px",
  width: "100%",
  fontSize: "16px",

  height: "48px",
  border: "1px solid #CED3DA",
}));

const SearchInput = styled("input")(({ theme }) => ({
  border: "none",
  "&:focus": {
    outline: "none",
  },
  width: "100%",
}));

const ManageCertificateText = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  color: "inherit",
  textDecoration: "none",
  fontSize: "21px",
}));

const PopperBoxWrapper = styled(Box)(({ theme }) => ({
  border: "1px solid #DEEAF6",
  borderRadius: "24px",
  padding: "16px",
  backgroundColor: "#ffffff",
  maxWidth: "300px",
  width: "250px",
  marginTop: "10px",
  marginRight: "20px",

  [theme.breakpoints.down("md")]: {
    padding: "16px",
  },
}));

const PopperWrapper = styled(Popper)(() => ({
  zIndex: "999 !important",
}));

const CancelButtonWrapper = styled(Button)(({ theme }) => ({
  fontSize: "16px",
  color: "#000000",
  height: "48px",
  textTransform: "capitalize",
  border: "1px solid #CED3DA",
}));

const SaveButtonWrapper = styled(Button)(({ theme }) => ({
  fontSize: "16px",
  color: "white",
  height: "48px",
  textTransform: "capitalize",
  borderRadius: "5px",
  background: "#D4A017",
  marginLeft: "16px",
}));

export {
  IconButtonWrapper,
  FilterButtonWrapper,
  SearchInputWrapper,
  SearchInput,
  ManageCertificateText,
  SaveButtonWrapper,
  CancelButtonWrapper,
  PopperBoxWrapper,
  PopperWrapper,
};
