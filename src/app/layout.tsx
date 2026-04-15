import type { Metadata } from "next";
import "./globals.css";
import theme from "../../theme";
import { ThemeProvider } from "@mui/material";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const metadata: Metadata = {
  title: "Wagagai Admin Panel",
  description: "Excellence in Precious Metal Refining",
  icons: { icon: "/wagagai-icon.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body style={{ width: "100vw" }}>
        {" "}
        <ThemeProvider theme={theme}>
          {children}
          <ToastContainer />
        </ThemeProvider>
      </body>
    </html>
  );
}
