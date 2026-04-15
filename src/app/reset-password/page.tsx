"use client";

import React, { useEffect, useState, Suspense } from "react";
import {
  ContainerWrapper,
  ImageWrapper,
  LoginButtonWrapper,
  PageWrapper,
  WelcomeMainText,
  WelcomeSubText,
  WelcomeText,
} from "./style";
import { Box, Stack, useMediaQuery, useTheme } from "@mui/material";
import { Formik, Form } from "formik";
import InputField from "@/src/components/common/ui/input";
import { resetPasswordSchema } from "@/src/constants/schema";
import { api } from "../../services/axiosInstance";
import { resetPassword } from "../../services/apiDefinition";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { LogoImage } from "@/src/components/common/style/Sidebarstyle";

const initialValues = {
  currentPassword: "",
  confirmPassword: "",
};

function ResetPasswordForm() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const [Id, setId] = useState<any>(null);
  const [Code, setCode] = useState<any>(null);
  const isNarrow = useMediaQuery("(max-width:1213px) and (min-width:900px)");

  useEffect(() => {
    const id = searchParams.get("id");
    const code = searchParams.get("code");
    setId(id);
    setCode(code);
  }, [searchParams]);

  const handleSubmit = async (values: any) => {
    const payload = {
      id: Id,
      code: Code,
      password: values.confirmPassword,
    };

    try {
      setLoading(true);
      const response = await api.post<any>(resetPassword, payload);
      if (response?.success) {
        toast.success(response?.message);
        setLoading(false);
        setTimeout(() => {
          router.push("/");
        }, 300);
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
        <Box sx={{
            flexBasis: { xs: "100%", md: "50%" }, // responsive basis
            flexGrow: 1,
            padding: { xs: "24px", md: "48px" },
            display: "flex",
            flexDirection: "column",
            // justifyContent: "space-between",
          }}>

          <Stack
            direction={isNarrow ? "column" : { xs: "column", md: "row" }}
            spacing={2}
            sx={{ marginBottom: "10px" }}
          >
            <WelcomeText variant="body1">Reset Account Password at{" "}</WelcomeText>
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
            Enter a new password for your email.
          </WelcomeSubText>

          <Formik
            initialValues={initialValues}
            validationSchema={resetPasswordSchema}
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
                  name="currentPassword"
                  type="password"
                  label="Create Password"
                  placeholder="Create Password"
                  sx={{ marginBottom: "16px" }}
                  required
                />
                <InputField
                  name="confirmPassword"
                  type="password"
                  label="Confirm Password"
                  placeholder="Confirm Password"
                  sx={{ marginBottom: "16px" }}
                  required
                />

                <LoginButtonWrapper type="submit" variant="contained" fullWidth>
                  {loading ? "Submitting ..." : "Reset password"}
                </LoginButtonWrapper>
              </Form>
            )}
          </Formik>
        </Box>

        <Box sx={{
            flexBasis: { xs: "100%", md: "50%" },
            flexGrow: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
          <ImageWrapper
            src="/asset/images/login-container-bg.png"
            alt="Login Illustration"
            width={400}
            height={400}
          />
        </Box>
      </ContainerWrapper>
    </PageWrapper>
  );
}

export default function ResetPassword() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ResetPasswordForm />
    </Suspense>
  );
}
