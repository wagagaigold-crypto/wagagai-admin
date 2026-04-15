"use client";
import React, { useState } from "react";
import {
  ContainerWrapper,
  ImageWrapper,
  LoginButtonWrapper,
  PageWrapper,
  WelcomeMainText,
  WelcomeSubText,
  WelcomeText,
} from "./style";
import { Box, Stack, Typography, useTheme, useMediaQuery } from "@mui/material";
import { Formik, Form } from "formik";
import InputField from "@/src/components/common/ui/input";
import { loginValidationSchema } from "@/src/constants/schema";
import { api } from "../services/axiosInstance";
import { signin } from "../services/apiDefinition";
import { toast } from "react-toastify";
import { setCookie } from "../utils/functions";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogoImage } from "../components/common/style/Sidebarstyle";

const initialValues = {
  email: "",
  password: "",
};

export default function Login() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const isNarrow = useMediaQuery("(max-width:1077px) and (min-width:900px)");

  const handleSubmit = async (values: any) => {
    const payload = {
      email: values.email,
      password: values.password,
    };

    try {
      setLoading(true);
      const response = await api.post<any>(signin, payload);
      if (response?.success) {
        const { token } = response.data;
        setCookie("wagagaiToken", token);
        toast.success(response?.message);
        setLoading(false);
        router.replace("/manage-certificates");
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

  const onForgotPassword = () => {
    router.push("/forgot-password");
  };

  const myLoader = ({ src }: any) => {
    return `/${src}`;
  };

  return (
    <PageWrapper>
      <ContainerWrapper>
        {/* Content Section */}
        <Box
          sx={{
            flexBasis: { xs: "100%", md: "50%" }, // responsive basis
            flexGrow: 1,
            padding: { xs: "24px", md: "48px" },
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <Stack direction="column" justifyContent="space-between" pb="5%">
            <Stack
              direction={isNarrow ? "column" : { xs: "column", md: "row" }}
              spacing={2}
              sx={{marginBottom: "10px"}}
            >
              <WelcomeText variant="body1">Welcome Back to</WelcomeText>
              <LogoImage
                src="/wagagai-logo-dark.png"
                width={120}
                height={120}
                alt="Wagagai logo"
                // onClick={() => {
                //   router.push("/manage-certificates");
                // }}
                // style={{ cursor: "pointer" }}
              />
            </Stack>

            <WelcomeSubText variant="body2">
              Please enter your details to sign in as <b>admin</b>
            </WelcomeSubText>

            <Formik
              initialValues={initialValues}
              validationSchema={loginValidationSchema}
              onSubmit={handleSubmit}
            >
              {() => (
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
                  <InputField
                    name="password"
                    type="password"
                    label="Password"
                    placeholder="Enter Your Password"
                    sx={{ marginBottom: "16px" }}
                    required
                    onForgotPassword={onForgotPassword}
                  />

                  <LoginButtonWrapper
                    type="submit"
                    variant="contained"
                    fullWidth
                  >
                    {loading ? "Submitting ..." : "Admin Login"}
                  </LoginButtonWrapper>
                </Form>
              )}
            </Formik>
          </Stack>

          {/* <Typography className="px-4 text-center">
            Designed and Developed by:{" "}
            <Link
              href="https://incipientinfotech.com.au/"
              className="font-semibold text-[#D89255] hover:underline"
            >
              Incipient Infotech
            </Link>
          </Typography> */}
        </Box>

        {/* Image Section */}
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
            loader={myLoader}
            src="/asset/images/login-container-bg.png"
            alt="Login Illustration"
            width={1000}
            height={750}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </Box>
      </ContainerWrapper>
    </PageWrapper>
  );
}
