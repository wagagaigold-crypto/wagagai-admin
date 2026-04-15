"use client";
import {
  Box,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";
import { Formik, Form } from "formik";
import InputField from "@/src/components/common/ui/input";
import {
  AddCertificateText,
  CancelButtonWrapper,
  SaveButtonWrapper,
} from "./style";
import SelectInput from "@/src/components/common/ui/selectInput";
import { AddCertificateValidationSchema } from "@/src/constants/schema";
import {
  brandOptions,
  getPurityOptionHook,
  metalTypeOptions,
  purityOptions,
  statusOptions,
  weightOptions,
  yearOptions,
} from "@/src/constants/data";
import { CertificateFormValuesInterface } from "@/src/constants/interface";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { api } from "@/src/services/axiosInstance";
import { addCertificate } from "@/src/services/apiDefinition";
import { useRouter } from "next/navigation";
import Cookies from 'js-cookie';
const getCurrentYear = () => new Date().getFullYear();

const initialValues: CertificateFormValuesInterface = {
  batchNo: "",
  serialNoStart: "",
  endingSerialNo: "",
  metalType: "gold",
  yearOfProduction: getCurrentYear().toString(),
  weight: "1kg",
  purity: "999.9",
  status: "active"
};

const AddCertificatePage = () => {
  const [purityDefaultValue, setPurityDefaultValue] = useState<any>(null);
  const [statusDefaultValue, setStatusDefaultValue] = useState<any>(null);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [invalidSerialNumbers, setInvalidSerialNumbers] = useState<string[]>(
    []
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const isAuthenticated = Cookies.get('wagagaiToken');
    if (!isAuthenticated) {
      router.replace('/');
    }
  }, [])

  // Function to handle form submission
  const handleSubmit = async (values: CertificateFormValuesInterface) => {
    const payload = {
      batchNo: values.batchNo,
      startingSerialNo: values.serialNoStart,
      endingSerialNo: values.endingSerialNo,
      metalType: values.metalType,
      manufactureYear: values.yearOfProduction,
      weight: values.weight,
      purity: values.purity,
      status: values.status
    };

    try {
      setLoading(true);
      const response = await api.post<any>(addCertificate, payload);
      if (response?.success) {
        if (response?.data?.inValidSerialNumbers?.length > 0) {
          setInvalidSerialNumbers(response.data.inValidSerialNumbers);
          setIsModalOpen(true);
        } else {
          toast.success(response?.message);
          setLoading(false);
          router.push("/manage-certificates");
        }
      } else {
        toast.error(response?.message || "Something went wrong!!");
        setLoading(false);
      }
    } catch (error: any) {
      setLoading(false);
      console.error("Error occurred:", error);
      toast.error(
        error?.response?.data?.message || "Failed to add certificate."
      );
    }
  };
  return (
    <Box
      sx={{
        border: "1px solid #CED3DA",
        borderRadius: "20px",
        padding: "36px",
        width: "100%",
      }}
    >
      <AddCertificateText variant="h6" marginBottom={4}>
        Add New Certificate
      </AddCertificateText>
      <Formik
        initialValues={initialValues}
        validationSchema={AddCertificateValidationSchema}
        onSubmit={handleSubmit}
      >
        {({ setFieldValue, values }) => {
          useEffect(() => {
            const data = getPurityOptionHook(values.weight);
            setPurityDefaultValue(data);
            setStatusDefaultValue("active");
            // console.log("data===", data, purityDefaultValue);
          }, [values.weight]);
          return (
            <Form>
              <Stack spacing={2}>
                <InputField
                  type="text"
                  name="serialNoStart"
                  label="Serial No. Start"
                  placeholder="Serial Number Start"
                  sx={{ width: { xs: "100%", md: "400px" } }}
                  isSerialNo={true}
                  required
                />
                <InputField
                  type="text"
                  name="endingSerialNo"
                  label="Serial No. End"
                  placeholder="Serial Number End"
                  sx={{ width: { xs: "100%", md: "400px" } }}
                  isSerialNo={true}
                  required
                />
                {/* Metal Type Select */}
                <SelectInput
                  name="metalType"
                  label="Metal Type"
                  options={metalTypeOptions}
                  placeholder="Select Metal Type"
                  defaultValue={values.metalType ? [values.metalType] : []}
                  setValue={setFieldValue}
                  sx={{ width: { xs: "100%", md: "400px" } }}
                />

                {/* Weight Select */}
                <SelectInput
                  name="weight"
                  label="Weight"
                  options={weightOptions}
                  placeholder="Select Weight"
                  defaultValue={values.weight ? [values.weight] : []}
                  setValue={setFieldValue}
                  sx={{ width: { xs: "100%", md: "400px" } }}
                />

                {/* Purity Select */}
                <SelectInput
                  name="purity"
                  label="Purity"
                  options={purityOptions}
                  placeholder="Select Purity"
                  defaultValue={
                    values.purity && values.purity !== purityDefaultValue
                      ? [values.purity]
                      : [purityDefaultValue]
                  }
                  sx={{ width: { xs: "100%", md: "400px" } }}
                  setValue={setFieldValue}
                />

                {/* Status */}
                <SelectInput
                  name="status"
                  label="status"
                  options={statusOptions}
                  placeholder="Select Status"
                  defaultValue={
                    values.status && values.status !== statusDefaultValue
                      ? [values.status]
                      : [statusDefaultValue]
                  }
                  sx={{ width: { xs: "100%", md: "400px" } }}
                  setValue={setFieldValue}
                />

                {/* Year of Production Select */}
                <SelectInput
                  name="yearOfProduction"
                  label="Year of Production"
                  options={yearOptions}
                  placeholder="Select Year"
                  defaultValue={
                    values.yearOfProduction ? [values.yearOfProduction] : []
                  }
                  setValue={setFieldValue}
                  sx={{ width: { xs: "100%", md: "400px" } }}
                />

                <InputField
                  type="text"
                  name="batchNo"
                  label="Batch No."
                  placeholder="Enter Batch Number"
                  sx={{ width: { xs: "100%", md: "400px" } }}
                  required
                />

                <Stack
                  direction={{ xs: "column", md: "row" }}
                  justifyContent="end"
                  spacing={2}
                >
                  <CancelButtonWrapper
                    onClick={() => router.push("/manage-certificates")}
                    variant="outlined"
                  >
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
              {/* Modal for invalid serial numbers */}
              <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <DialogTitle>Invalid Serial Numbers</DialogTitle>
                <DialogContent>
                  <Typography variant="body1" mb={4}>
                    The following serial numbers could not be created as they
                    are duplicated and already created:
                  </Typography>
                  <Typography variant="body1" mb={4}>
                    {invalidSerialNumbers.length > 5
                      ? `${invalidSerialNumbers.slice(0, 5).join(", ")}...`
                      : invalidSerialNumbers.join(", ")}
                  </Typography>
                  <Typography variant="body1" mb={4}>
                    All other records were created successfully.
                  </Typography>
                </DialogContent>
                <DialogActions>
                  <Button
                    onClick={() => {
                      setIsModalOpen(false);
                      router.push("/manage-certificates");
                    }}
                  >
                    Close
                  </Button>
                </DialogActions>
              </Dialog>
            </Form>
          );
        }}
      </Formik>
    </Box>
  );
};

export default AddCertificatePage;
