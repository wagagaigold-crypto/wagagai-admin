"use client";
import { TextField, TextFieldProps, styled } from "@mui/material";

const InputFieldLabel = styled("label")(({ theme }) => ({
  fontSize: "16px",
  fontWeight: "400",
  fontFamily: "DIN Next, sans-serif",
  color: "#0A2540",
}));

const InputFieldInput = styled(TextField)<TextFieldProps>(({ theme }) => ({
  borderRadius: "7px",
  marginTop: "4px",
  "& input::placeholder": {
    fontSize: "16px",
    fontFamily: "DIN Next, sans-serif",
    opacity: "70%",
    fontWeight: 300,
    color: "#425466",
  },
  "& textarea::placeholder": {
    fontSize: "24px",
    color: "#425466",
    fontFamily: "DIN Next, sans-serif",
    opacity: "70%",
    fontWeight: 300,
  },
  "& fieldset": {
    border: "1px solid #CED3DA",
  },
}));
export { InputFieldLabel, InputFieldInput };
