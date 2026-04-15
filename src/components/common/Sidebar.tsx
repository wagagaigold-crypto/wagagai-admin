"use client";
import React, { useEffect, useState } from "react";
import {
  Box,
  CssBaseline,
  Toolbar,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  useMediaQuery,
  Stack,
} from "@mui/material";
import { Menu as MenuIcon } from "@mui/icons-material";
import { useTheme } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import Image from "next/image";
import Link from "next/link";
import {
  AppBarWrapper,
  CertificateButtonWrapper,
  DrawerWrapper,
  ListItemWrapper,
  LogoImage,
  AvtarImage,
  LogoText,
  LogoutButtonWrapper,
  ToolbarWrapper,
  SideLogoImage,
} from "./style/Sidebarstyle";
import { usePathname } from "next/navigation";
import { deleteCookie } from "@/src/utils/functions";
import { useRouter } from "next/navigation";
import { getProfile } from "@/src/services/apiDefinition";
import { api } from "@/src/services/axiosInstance";
import { toast } from "react-toastify";

const drawerWidth = 300;

const menuItems = [
  {
    text: "Dashboard",
    path: "/dashboard",
    icon: "/asset/icon/dashboard.svg",
  },
  {
    text: "Manage Certificates",
    path: "/manage-certificates",
    icon: "/asset/icon/manage-certificate.png",
  },
  {
    text: "Settings",
    path: "/settings",
    icon: "/asset/icon/setting.svg",
  },
];

export default function Sidebar() {
  const [Ploading, setPLoading] = useState<boolean>(true);
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [activeItem, setActiveItem] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const [profile, setProfile] = useState<any>({
    name: "",
    email: "",
    avatar: "",
  });
  const handleDrawerToggle = () => {
    setOpen(!open);
  };

  const handleItemClick = (item: any) => {
    setActiveItem(item.text);
  };

  // set the default active item based on the current URL path
  useEffect(() => {
    const currentPath = pathname;
    const menuItem = menuItems?.find((item) => item.path === currentPath);
    if (menuItem) {
      setActiveItem(menuItem.text);
    }
  }, [pathname]);

  const handleLogout = () => {
    deleteCookie("wagagaiToken");
    router.push("/");
    toast.success("Logout successfully!")
  };
  const getProfileDetails = async () => {
    try {
      const response = await api.get<any>(getProfile);
      if (response?.success) {
        setPLoading(false);
        const { name, email, avatar } = response.data;
        setProfile((prev: any) => ({
          ...prev,
          name: name || "",
          email: email || "",
          avatar: avatar || "",
        }));
      } else {
        setPLoading(false);
        console.error(response?.message || "Something went wrong!!");
      }
    } catch (err: any) {
      setPLoading(false);
      console.error("Error is:", err);
      console.error(err?.response?.data?.message || "Failed to getProfile.");
    }
  };
  useEffect(() => {
    getProfileDetails();
  }, []);
  useEffect(() => {
    const handleProfileUpdate = (event: any) => {
      getProfileDetails();
    };

    // Listen for the custom event
    window.addEventListener("profileUpdated", handleProfileUpdate);

    // Cleanup listener on unmount
    return () => {
      window.removeEventListener("profileUpdated", handleProfileUpdate);
    };
  }, []);

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBarWrapper
        position="fixed"
        sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
      >
        <Box>
          <ToolbarWrapper>
            {isMobile && (
              <IconButton
                edge="start"
                color="inherit"
                aria-label="menu"
                onClick={handleDrawerToggle}
                sx={{ mr: 2 }}
              >
                <MenuIcon />
              </IconButton>
            )}

            <SideLogoImage
              src="/wagagai-logo-dark.png"
              width={140}
              height={33}
              alt="Wagagai logo"
              onClick={() => {
                router.push("/manage-certificates");
              }}
              style={{ cursor: "pointer" }}
              // className="h-[47px] w-[139px]"
            />
          </ToolbarWrapper>
        </Box>
        <ToolbarWrapper>
          <Stack direction="row" alignItems="center">
            <CertificateButtonWrapper
              variant="contained"
              startIcon={<AddIcon />}
              sx={{ display: { xs: "none", md: "flex" } }}
            >
              <Link href="/add-certificate"> Add Certificate</Link>
            </CertificateButtonWrapper>
            {Ploading ? (
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: "#eee",
                  margin: "0 10px",
                }}
              />
            ) : (
              <AvtarImage
                src={
                  profile?.avatar
                    ? `${profile?.avatar}`
                    : "/asset/images/profile.png"
                }
                width={36}
                height={36}
                alt="logo"
              />
            )}{" "}
            <LogoText
              variant="body1"
              sx={{ display: { xs: "none", md: "flex" } }}
            >
              {profile?.name}
            </LogoText>
          </Stack>
        </ToolbarWrapper>
      </AppBarWrapper>
      <DrawerWrapper
        variant={isMobile ? "temporary" : "permanent"}
        open={isMobile ? open : true}
        onClose={handleDrawerToggle}
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
          },
          display: { xs: "block", sm: "block" },
        }}
      >
        <Toolbar />
        <Box
          sx={{
            overflow: "auto",
            display: "flex",
            flexDirection: "column",
            height: "100%",
            marginTop: "20px",
          }}
        >
          <List>
            {menuItems.map((item) => (
              <ListItemWrapper
                key={item.text}
                disablePadding
                className={activeItem === item.text ? "active" : ""}
              >
                <Link href={item.path} passHref className="font-bold">
                  <ListItemButton
                    component="div"
                    onClick={() => handleItemClick(item)}
                  >
                    <ListItemIcon>
                      <Image
                        src={item.icon}
                        alt={item.text}
                        width={24}
                        height={24}
                      />
                    </ListItemIcon>
                    <ListItemText
                      primary={item.text}
                      primaryTypographyProps={{ className: "font-bold" }}
                    />
                  </ListItemButton>
                </Link>
              </ListItemWrapper>
            ))}
          </List>
        </Box>
        {/* Logout button */}
        <Box sx={{ mt: "auto", p: 2 }}>
          <CertificateButtonWrapper
            variant="contained"
            startIcon={<AddIcon />}
            sx={{ display: { md: "none" }, mb: 3 }}
          >
            Add Certificate
          </CertificateButtonWrapper>

          <LogoutButtonWrapper
            startIcon={
              <Image
                src={"/asset/images/logout.svg"}
                alt="Logout"
                width={24}
                height={24}
                style={{ marginRight: "16px" }}
              />
            }
            onClick={handleLogout}
          >
            Logout
          </LogoutButtonWrapper>
        </Box>
      </DrawerWrapper>
      {/* <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
      </Box> */}
    </Box>
  );
}
