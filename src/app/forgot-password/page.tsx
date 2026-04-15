"use client";
import React, { useState } from "react";
import {
  ContainerWrapper,
  CustomCheckbox,
  CustomFormControlLabel,
  ImageWrapper,
  LoginButtonWrapper,
  PageWrapper,
  WelcomeMainText,
  WelcomeSubText,
  WelcomeText,
} from "../style";
import {
  Box,
  Checkbox,
  FormControlLabel,
  stackClasses,
  Stack,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Formik, Form, Field } from "formik";
import InputField from "@/src/components/common/ui/input";
import { forgotPasswordSchema } from "@/src/constants/schema";
import { api } from "../../services/axiosInstance";
import { forgotPassword as forgot } from "../../services/apiDefinition";
import { toast } from "react-toastify";
import { setCookie } from "../../utils/functions";
import { useRouter } from "next/navigation";
import EmailSentModal from "@/src/components/ModalBody/EmailSent";
import { LogoImage } from "@/src/components/common/style/Sidebarstyle";

const initialValues = {
  email: "",
};

export default function forgotPassword() {
  const [loading, setLoading] = useState(false);
  const [modalView, setModalView] = useState(false);
  const router = useRouter();

  const isNarrow = useMediaQuery("(max-width:1122px) and (min-width:900px)");

  const handleSubmit = async (values: any) => {
    const payload = {
      email: values.email,
    };

    try {
      setLoading(true);
      const response = await api.post<any>(forgot, payload);
      if (response?.success) {
        toast.success(response?.message);
        setLoading(false);
        setModalView(true);
      } else {
        toast.error(response?.message || "Something went wrong!!");
        setLoading(false);
      }
    } catch (err: any) {
      console.error("Error is:", err);
      toast.error(err?.response?.data?.message || "Failed to login.");
      setLoading(false);
    }
  };
  return (
    <PageWrapper>
      <ContainerWrapper>
        <Box
          sx={{
            flexBasis: { xs: "100%", md: "50%" }, // responsive basis
            flexGrow: 1,
            padding: { xs: "24px", md: "48px" },
            display: "flex",
            flexDirection: "column",
            // justifyContent: "space-between",
          }}
        >
          <Stack
            direction={isNarrow ? "column" : { xs: "column", md: "row" }}
            spacing={2}
            sx={{ marginBottom: "10px" }}
          >
            <WelcomeText variant="body1">Forgot Your Password at </WelcomeText>
            <LogoImage
              src="/wagagai-logo-dark.png"
              width={140}
              height={33}
              alt="Wagagai logo"
              onClick={() => {
                router.push("/");
              }}
              style={{ cursor: "pointer" }}
            />
          </Stack>

          <WelcomeSubText variant="body2">
            Please enter your email to reset your password.
          </WelcomeSubText>

          <Formik
            initialValues={initialValues}
            validationSchema={forgotPasswordSchema}
            onSubmit={handleSubmit}
          >
            {({ values }) => (
              <Form
                style={{
                  display: "flex",
                  flexDirection: "column",
                  width: "100%",
                }}
              >
                <InputField
                  name="email"
                  label="Email"
                  placeholder="Enter Your Email Address"
                  sx={{ marginBottom: "16px" }}
                  required
                />

                <LoginButtonWrapper type="submit" variant="contained" fullWidth>
                  {loading ? "Submitting ..." : "Submit"}
                </LoginButtonWrapper>
              </Form>
            )}
          </Formik>
        </Box>

        <Box
          sx={{
            flexBasis: { xs: "100%", md: "50%" },
            flexGrow: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ImageWrapper
            src="/asset/images/login-container-bg.png"
            alt="Login Illustration"
            width={400}
            height={400}
          />
        </Box>
      </ContainerWrapper>
      {modalView && (
        <EmailSentModal
          open={modalView}
          onClose={() => {
            setModalView(false);
          }}
          loading={loading}
        />
      )}
    </PageWrapper>
  );
}
