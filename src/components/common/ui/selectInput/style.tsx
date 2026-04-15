"use client";
import { Select, styled } from "@mui/material";

const SelectInputWrapper = styled(Select)({
  marginTop: "8px",
  "& input::placeholder": {
    fontSize: "16px",
    color: "#425466",
  },
  "& fieldset": {
    borderColor: "#DEEAF6",
  },
  "& .MuiSelect-select": {
    // opacity: "50% !important",
  },
});

const InputFieldLabel = styled("label")(({ theme }) => ({
  fontSize: "16px",
  fontWeight: "400",
  color: "#0A2540",
  fontFamily: "DIN Next, sans-serif",
}));

export { SelectInputWrapper, InputFieldLabel };
