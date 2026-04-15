"use client";
import React, { useState } from "react";
import { Stack, useTheme, useMediaQuery } from "@mui/material";
import { Formik, Form } from "formik";
import InputField from "@/src/components/common/ui/input";
import SelectInput from "@/src/components/common/ui/selectInput";
import {
  CancelButtonWrapper,
  EditCertificateText,
  SaveButtonWrapper,
} from "./style";

import Grid from "@mui/material/Grid2";
import { EditCertificateValidationSchema } from "@/src/constants/schema";
import {
  metalTypeOptions,
  purityOptions,
  statusOptions,
  weightOptions,
  yearOptions,
} from "@/src/constants/data";
import { CertificateFormValuesInterface } from "@/src/constants/interface";
import { api } from "@/src/services/axiosInstance";
import { editCertificate } from "@/src/services/apiDefinition";
import { toast } from "react-toastify";
import { CommonDialog } from "../../common/ui/Dialog";

interface EditCertificateModalProps {
  open: boolean;
  onClose: () => void;
  certificate: any;
}

const EditCertificateModal: React.FC<EditCertificateModalProps> = ({
  open,
  onClose,
  certificate,
}) => {
  const [loading, setLoading] = useState<boolean>(false);

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  const initialValues: CertificateFormValuesInterface = {
    serialNumber: certificate?.serialNo || "",
    metalType: certificate?.metalType.toLowerCase() || "",
    weight: certificate?.weight || "",
    purity: certificate?.purity || "",
    status: certificate?.status || "",
    year: certificate?.manufactureYear || "",
    batchNumber: certificate?.batchNo || "",
  };
  const updateCertificate = async (values: any) => {
    const payload = {
      serialNo: values?.serialNumber || "",
      metalType: values?.metalType || "",
      weight: values?.weight || "",
      purity: values?.purity || "",
      status: values?.status || "",
      batchNo: values?.batchNumber || "",
      manufactureYear: values?.year || "",
    };
    try {
      setLoading(true);
      const response = await api.post<any>(editCertificate, payload);
      if (response?.success) {
        toast.success(response?.message);
        onClose();
        setTimeout(() => {
          window.location.reload();
        }, 1500);
      } else {
        toast.error(response?.message || "Something went wrong!!");
      }
      setLoading(false);
    } catch (err: any) {
      console.error("Error is:", err);
      toast.error(
        err?.response?.data?.message || "Failed to updateCertificate."
      );
      setLoading(false);
    }
  };
  return (
    <CommonDialog
      open={open}
      onClose={onClose}
      sx={{
        maxWidth: "700px",
        padding: "38px",
        borderRadius: "20px",
        border: "1px solid #CED3DA",
        backgroundColor: "#FFFFFF",
      }}
    >
      <>
        <EditCertificateText variant="body1">
          Edit Certificate
        </EditCertificateText>
        {/* <EditCertificateSubText variant="body2" marginBottom={4}>
          Lorem Ipsum is simply dummy text of the printing and.{" "}
        </EditCertificateSubText> */}
        <Formik
          initialValues={initialValues}
          validationSchema={EditCertificateValidationSchema}
          onSubmit={updateCertificate}
        >
          {({ setFieldValue, values }) => (
            <Form>
              <Stack spacing={2}>
                {/* Serial Number Input */}
                <InputField
                  type="text"
                  name="serialNumber"
                  label="Serial No. of Certificate"
                  placeholder="Serial No. of Certificate"
                  sx={{ width: "100%" }}
                  disabled
                />
                {/* Group Inputs into two columns */}
                <Grid container columnSpacing={4} rowSpacing={3} alignItems="flex-end">
                  {/* Left Column */}
                  <Grid size={{ md: 6, sm: 12, xs: 12 }}>
                    {/* Metal Type Select */}
                    <SelectInput
                      name="metalType"
                      label="Metal Type"
                      options={metalTypeOptions}
                      placeholder="Select Metal Type"
                      defaultValue={values.metalType ? [values.metalType] : []}
                      setValue={setFieldValue}
                      sx={{ width: "100%" }}
                    />
                  </Grid>

                  {/* Right Column */}
                  <Grid size={{ md: 6, sm: 12, xs: 12 }}>
                    {/* Weight Select */}
                    <SelectInput
                      name="weight"
                      label="Weight"
                      options={weightOptions}
                      placeholder="Select Weight"
                      defaultValue={values.weight ? [values.weight] : []}
                      setValue={setFieldValue}
                      sx={{ width: "100%" }}
                    />
                  </Grid>

                  {/* Left Column */}
                  <Grid size={{ md: 6, sm: 12, xs: 12 }}>
                    {/* Purity Select */}
                    <SelectInput
                      name="purity"
                      label="Purity"
                      options={purityOptions}
                      placeholder="Select Purity"
                      defaultValue={values.purity ? [values.purity] : []}
                      setValue={setFieldValue}
                      sx={{ width: "100%" }}
                    />
                  </Grid>

                  {/* Right Column */}
                  <Grid size={{ md: 6, sm: 12, xs: 12 }}>
                    {/* Year of Production Select */}
                    <SelectInput
                      name="year"
                      label="Year of Production"
                      options={yearOptions}
                      placeholder="Select Year"
                      defaultValue={values.year ? [values.year] : []}
                      setValue={setFieldValue}
                      sx={{ width: "100%" }}
                    />
                  </Grid>

                  <Grid size={{ md: 6, sm: 12, xs: 12 }}>
                    {/* Year of Production Select */}
                    <SelectInput
                      name="status"
                      label="Status"
                      options={statusOptions}
                      placeholder="Select Status"
                      defaultValue={values.status ? [values.status] : []}
                      setValue={setFieldValue}
                      sx={{ width: "100%" }}
                    />
                  </Grid>

                  <Grid size={{ md: 6, sm: 12, xs: 12 }}>
                    {/* Batch Number Input */}
                    <InputField
                      type="text"
                      name="batchNumber"
                      label="Batch No."
                      placeholder="Enter Batch Number"
                      sx={{ width: "100%" }}
                      // sx={{
                      //   width: "100%",
                      //   // marginTop:"15px !important",
                      //   "& .MuiInputBase-root": {
                      //     minHeight: "45px",
                      //   },
                      // }}
                      required
                    />
                  </Grid>
                </Grid>

                {/* Action Buttons */}
                <Stack
                  direction={isSmallScreen ? "column" : "row"}
                  spacing={2}
                  alignItems="center"
                  justifyContent={isSmallScreen ? "center" : "flex-end"}
                  sx={{ marginTop: "38px !important" }}
                >
                  <CancelButtonWrapper variant="outlined" onClick={onClose}>
                    Cancel
                  </CancelButtonWrapper>

                  <SaveButtonWrapper
                    type="submit"
                    variant="contained"
                    disabled={loading}
                  >
                    {loading ? "Saving" : "Save Certificate"}
                  </SaveButtonWrapper>
                </Stack>
              </Stack>
            </Form>
          )}
        </Formik>
      </>
    </CommonDialog>
  );
};

export default EditCertificateModal;
