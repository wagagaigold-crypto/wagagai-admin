"use client";
import { Bai_Jamjuree } from "next/font/google";
import { createTheme } from "@mui/material/styles";

const baiJamjuree = Bai_Jamjuree({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  display: "swap",
});

const theme = createTheme({
  typography: {
    body1: {
      fontFamily: baiJamjuree.style.fontFamily,
    },
    body2: {
      fontFamily: "DIN Next, sans-serif",
      opacity: "70%",
      fontWeight: 300,
    },
  },
  components: {
    MuiTextField: {
      styleOverrides: {
        root: {
          fontFamily: baiJamjuree.style.fontFamily,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          fontFamily: baiJamjuree.style.fontFamily,
        },
      },
    },
  },
});

export default theme;
