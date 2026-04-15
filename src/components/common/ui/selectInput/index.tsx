import React, { useEffect, useState } from "react";
import { Stack, Typography, MenuItem } from "@mui/material";
import { ErrorMessage, Field, FieldProps } from "formik";
import { InputFieldLabel, SelectInputWrapper } from "./style";

// Define types for props
interface SelectOption {
  value: string | number;
  label: string;
}

interface SelectInputProps {
  name: string;
  label: string;
  options: SelectOption[];
  placeholder: string;
  defaultValue?: string[];
  setValue: (field: string, value: any) => void;
  required?: boolean;
  sx?: any;
}

// Common SelectInput component
const SelectInput: React.FC<SelectInputProps> = ({
  name,
  label,
  options,
  placeholder,
  defaultValue = [],
  setValue,
  required = false,
  sx = { width: "100%" },
}) => {
  const [state, setState] = useState<string[]>(defaultValue);

  useEffect(() => {
    setState(defaultValue);
  }, [defaultValue]);

  const handleChange = (event: any) => {
    const temp = event.target.value as string;
    setState(temp ? [temp] : []);
    setValue(name, temp);
  };

  return (
    <Stack spacing={2}>
      <InputFieldLabel>
        {label}
        {required && <span style={{ color: "red" }}> *</span>}
      </InputFieldLabel>
      <Field name={name}>
        {({ field, form }: FieldProps) => (
          <>
            <SelectInputWrapper
              {...field}
              value={state}
              onChange={handleChange}
              displayEmpty
              inputProps={{
                "aria-label": "Select",
                MenuProps: {
                  MenuListProps: {
                    sx: {
                      maxHeight: "250px",
                      height: "100%",
                    },
                  },
                },
              }}
              sx={sx}
            >
              <MenuItem disabled value="">
                {placeholder}
              </MenuItem>
              {options.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </SelectInputWrapper>
            {form.touched[name] && form.errors[name] && (
              <span style={{ color: "#d32f2f" }}>
                <ErrorMessage name={name} component="div" />
              </span>
            )}
          </>
        )}
      </Field>
    </Stack>
  );
};

export default SelectInput;
