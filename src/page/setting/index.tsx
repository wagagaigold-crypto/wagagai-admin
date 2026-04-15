"use client";
import { Box, IconButton, Stack } from "@mui/material";
import { Formik, Form } from "formik";
import InputField from "@/src/components/common/ui/input";
import {
  AddCertificateText,
  CancelButtonWrapper,
  SaveButtonWrapper,
} from "./style";
import Image from "next/image";
import { settingValidationSchema } from "@/src/constants/schema";
import { SettingValuesInterface } from "@/src/constants/interface";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { api } from "@/src/services/axiosInstance";
import { getProfile, updateProfile } from "@/src/services/apiDefinition";
import { useRouter } from "next/navigation";
import { deleteCookie } from "@/src/utils/functions";
import Cookies from 'js-cookie';

const initialValues: SettingValuesInterface = {
  avatar: "",
  fullName: "",
  email: "",
  oldPassword: "",
  newPassword: "",
};

const SettingPage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);
  const [Ploading, setPLoading] = useState<boolean>(true);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    const isAuthenticated = Cookies.get('wagagaiToken');
    if (!isAuthenticated) {
      router.replace('/');
    }
  }, [])

  const getProfileDetails = async (setFieldValue: any) => {
    try {
      const response = await api.get<any>(getProfile);
      if (response?.success) {
        const { name, email, avatar } = response.data;
        setFieldValue("fullName", name);
        setFieldValue("email", email);
        setFieldValue("avatar", avatar);
      } else {
        toast.error(response?.message || "Something went wrong!!");
      }
    } catch (err: any) {
      console.error("Error is:", err);
      toast.error(err?.response?.data?.message || "Failed to getProfile.");
    } finally {
      setPLoading(false);
    }
  };

  const handleSubmit = async (values: SettingValuesInterface) => {
    const formData = new FormData();
    formData.append("name", values.fullName);

    // ✅ check if password is being changed
    const passwordChanged = !!(
      values.oldPassword?.trim() && values.newPassword?.trim()
    );

    if (passwordChanged) {
      formData.append("oldPassword", values.oldPassword.trim());
      formData.append("newPassword", values.newPassword.trim());
    }

    if (values?.avatar) {
      formData.append("avatar", values.avatar);
    }

    try {
      setLoading(true);
      const response = await api.post<any>(
        updateProfile,
        formData,
        "multipart/form-data"
      );

      if (response?.success) {
        toast.success(response?.message);

        // trigger event for other components
        setTimeout(() => {
          const event = new CustomEvent("profileUpdated", { detail: "done" });
          window.dispatchEvent(event);
        }, 500);

        // ✅ only logout & redirect if password was changed
        if (passwordChanged) {
          deleteCookie("wagagaiToken");
          setTimeout(() => {
            toast.success("Logged out successfully!");
            router.push("/");
          }, 5000);
        }
      } else {
        toast.error(response?.message || "Something went wrong!!");
      }
    } catch (err: any) {
      console.error("Error is:", err);
      toast.error(err?.response?.data?.message || "Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: any, setFieldValue: any) => {
    const file = e.target.files?.[0];

    if (file) {
      const reader: any = new FileReader();
      reader.onload = () => {
        setSelectedFile(file);
        setFieldValue("avatar", file);
      };
      reader.readAsDataURL(file);
    }
  };
  return (
    <Box
      sx={{
        border: "1px solid #CED3DA",
        borderRadius: "20px",
        padding: "36px",
        width: "100%",
        height: "85vh",
        display: "flex",
        flexDirection: "column",
        "@media (max-width:899px)": {
          height: "auto",
        },
      }}
    >
      <Box>
        {" "}
        <AddCertificateText variant="body1" marginBottom={4}>
          Settings
        </AddCertificateText>
      </Box>

      <Formik
        initialValues={initialValues}
        validationSchema={settingValidationSchema}
        onSubmit={handleSubmit}
      >
        {({ setFieldValue, values }) => {
          useEffect(() => {
            getProfileDetails(setFieldValue);
          }, []);
          return (
            <Form
              // style={{
              //   // height: "100%",
              //   // display: "flex",
              //   // flexDirection: "column",
              //   // justifyContent: "space-between",
              // }}
              style={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Box sx={{ flexGrow: 1 }}>
                {Ploading ? (
                  <div
                    style={{
                      width: "100px",
                      height: "100px",
                      borderRadius: "50%",
                      background: "#eee",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      position: "relative",
                      width: "fit-content",
                      marginBottom: "16px",
                    }}
                  >
                    {/* Avatar as placeholder */}
                    <Image
                      // name="avatar"
                      src={
                        selectedFile
                          ? URL.createObjectURL(selectedFile)
                          : values.avatar
                          ? `${values.avatar}`
                          : "/asset/images/profile.png"
                      }
                      alt="profile"
                      width={100}
                      height={100}
                      style={{
                        width: "100px",
                        height: "100px",
                        borderRadius: "50%",
                      }}
                    />{" "}
                    {/* <Avatar sx={{ width: 100, height: 100 }} /> */}
                    {/* Icon button for file input */}
                    <IconButton
                      sx={{
                        position: "absolute",
                        bottom: 0,
                        right: -10,
                        // backgroundColor: "white",
                        borderRadius: "50%",
                      }}
                      aria-label="upload picture"
                      component="label"
                    >
                      <input
                        hidden
                        accept="image/*"
                        type="file"
                        onChange={(e: any) =>
                          handleFileChange(e, setFieldValue)
                        }
                        name="avatar"
                        // ref={profileImageRef}
                      />
                      <Image
                        src="/asset/icon/edit.svg"
                        alt="profile"
                        width={35}
                        height={35}
                      />{" "}
                      {/* <AddIcCallOutlined /> */}
                    </IconButton>
                  </div>
                )}

                <Box>
                  <InputField
                    name="fullName"
                    label="Full Name"
                    placeholder="Enter Full Name"
                    sx={{ width: { xs: "100%", md: "400px" } }}
                  />
                  <InputField
                    name="email"
                    label="Email"
                    placeholder="Enter Email"
                    sx={{ width: { xs: "100%", md: "400px" } }}
                    disabled
                  />
                  <InputField
                    name="oldPassword"
                    type="password"
                    label="Old Password"
                    placeholder="Old Password"
                    sx={{ width: { xs: "100%", md: "400px" } }}
                    // required
                  />
                  <InputField
                    name="newPassword"
                    type="password"
                    label="New Password"
                    placeholder="New Password"
                    sx={{ width: { xs: "100%", md: "400px" } }}
                    // required
                  />
                </Box>
              </Box>
              <Stack
                direction={{ xs: "column", md: "row" }}
                justifyContent="end"
                spacing={2}
              >
                <CancelButtonWrapper
                  type="button"
                  variant="outlined"
                  onClick={() => router.push("/manage-certificates")}
                >
                  Cancel
                </CancelButtonWrapper>
                <SaveButtonWrapper type="submit" variant="contained">
                  {loading ? "Updating" : "Update Changes"}
                </SaveButtonWrapper>
              </Stack>
            </Form>
          );
        }}
      </Formik>
    </Box>
  );
};

export default SettingPage;
