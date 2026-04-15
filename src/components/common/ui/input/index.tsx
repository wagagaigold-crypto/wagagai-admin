import React, { useState } from "react";
import {
  Stack,
  InputAdornment,
  IconButton,
  Box,
  Typography,
} from "@mui/material";
import { ErrorMessage, Field } from "formik";
import { InputFieldInput, InputFieldLabel } from "./style";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { usePathname } from "next/navigation";

type InputPropsType = {
  name: string;
  label: string;
  placeholder: string;
  type?: "text" | "number" | "password";
  value?: string | number;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  required?: boolean;
  sx?: any;
  onForgotPassword?: () => void;
  isSerialNo?: boolean;
};

const InputField = ({
  name,
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  onBlur,
  disabled = false,
  required = false,
  sx = { width: "100%" },
  onForgotPassword,
  isSerialNo = false,
}: InputPropsType) => {
  const [showPassword, setShowPassword] = useState(false);
  const pathname = usePathname();

  const handleClickShowPassword = () => setShowPassword((prev) => !prev);
  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault();
  };

  return (
    <Stack spacing={1}>
      {/* Label and Forgot Password link */}
      <Box
        sx={{
          width: sx.width || "100%",
          display: "flex",
          justifyContent: { xs: "flex-start", md: "space-between" }, // stack left on mobile
          alignItems: { xs: "flex-start", md: "center" },
          flexDirection: { xs: "column", md: "row" }, // column on small, row on desktop
          gap: { xs: 1, md: 0 }, // spacing between items on mobile
        }}
      >
        <InputFieldLabel>
          {label}
          {required && <span style={{ color: "red" }}> *</span>}
        </InputFieldLabel>
        {type === "password" &&
        pathname !== "/settings" &&
        pathname !== "/reset-password" ? (
          <InputFieldLabel
            sx={{ cursor: "pointer", color: "#D4A017 !important" }}
            onClick={onForgotPassword}
          >
            Forgot Password?
          </InputFieldLabel>
        ) : null}
      </Box>

      <Field name={name}>
        {({ field, meta }: any) => (
          <>
            <InputFieldInput
              {...field}
              placeholder={placeholder}
              type={
                type === "password"
                  ? showPassword
                    ? "text"
                    : "password"
                  : type
              }
              // value={value || field.value}
              value={
                isSerialNo
                  ? typeof value === "string"
                    ? value.toUpperCase()
                    : typeof field.value === "string"
                    ? field.value.toUpperCase()
                    : value
                  : value || field.value
              }
              onChange={onChange || field.onChange}
              onBlur={onBlur || field.onBlur}
              disabled={disabled}
              error={meta.touched && Boolean(meta.error)}
              sx={sx}
              InputProps={{
                ...(type === "password" && {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleClickShowPassword}
                        onMouseDown={handleMouseDownPassword}
                        edge="end"
                        sx={{ color: "#D4A017" }}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }),
                ...(type === "number" && { inputProps: { min: 1 } }),
              }}
            />
            <span style={{ color: "#d32f2f" }}>
              <ErrorMessage name={name} component="div" />
            </span>
          </>
        )}
      </Field>
    </Stack>
  );
};

export default InputField;
