import { Box, ThemeProvider } from "@mui/material";
import Sidebar from "@/src/components/common/Sidebar";
import theme from "@/theme";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Box display="flex">
      <Sidebar />
      <Box
        sx={{
          flex: 1,
          padding: "36px",
          marginTop: "80px",
          width: "100%",
          overflowX: "auto",
        }}
      >
        <ThemeProvider theme={theme}>{children}</ThemeProvider>
      </Box>
    </Box>
  );
}
