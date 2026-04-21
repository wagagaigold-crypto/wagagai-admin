"use client";
import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import {
  CertificateText,
  CertificateLabel,
  CertificateContainer,
  CertificateWrapper,
  CertificateTitle,
} from "./style/CertificateStyle";
import QRCode from "react-qr-code";
import Grid from "@mui/material/Grid2";
import BrandComponent from "./Brand";
import Image from "next/image";

interface CertificateProps {
  serialNumber: string;
  weight: string;
  metal: string;
  fineness: string;
  year: any;
  batchNumber: string;
  sku: string;
  brand: string;
}

const Certificate: React.FC<CertificateProps> = ({
  serialNumber,
  weight,
  metal,
  fineness,
  year,
  batchNumber,
  sku,
  brand,
}) => {
  const qrValue = `${
    process.env.NEXT_PUBLIC_QR_REDIRECT_URL
  }/${encodeURIComponent(serialNumber)}`;

  const certificateDetails = [
    { label: "Serial Number", value: serialNumber },
    { label: "Weight", value: `${weight}` },
    { label: "Metal", value: metal },
    { label: "Fineness", value: fineness },
    { label: "Year of Production", value: year },
    { label: "Batch Number", value: batchNumber },
    { label: "Certified Essayer", value: "-" },
  ];

  return (
    <CertificateContainer p={{ xs: 3, md: 4 }}>
      <CertificateWrapper>
        {/* Header */}
        <Box
          p={{ xs: 2, md: 4 }}
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            height: "100px",
            background: "#252525",
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          <div>
            <CertificateTitle variant="body1" sx={{ display: "flex" }}>
              <Image
                src={"/wagagai-logo-dark.png"}
                alt="Logout"
                width={70}
                height={70}
                style={{ marginLeft: "10px" }}
              />
            </CertificateTitle>
          </div>
          <div>
            <CertificateTitle variant="body1" sx={{ color: "#D4A017" }}>
              CERTIFICATE
            </CertificateTitle>
          </div>{" "}
        </Box>

        {/* Certificate Details */}

        <Box p={{ xs: 2, md: 4 }}>
          <Box mb={12}>
            {certificateDetails.map((item, index) => (
              <Grid container size={{ xs: 12 }} key={index}>
                {/* Left Column (Label) */}
                <Grid
                  size={{ xs: 6, md: 6 }}
                  sx={{
                    borderRight: { xs: "1px solid #CED3DA" },
                  }}
                >
                  <Box
                    sx={{
                      background: index % 2 === 0 ? "#fff" : "#282828",
                      padding: "12px",
                      height: "100%",
                      width: "100%",
                      // height: "48px",
                    }}
                  >
                    <CertificateLabel
                      variant="body1"
                      sx={{ color: index % 2 === 0 ? "black" : "white" }}
                    >
                      {item.label}
                    </CertificateLabel>
                  </Box>
                </Grid>
                <Grid size={{ xs: 6, md: 6 }}>
                  <Box
                    sx={{
                      background: index % 2 === 0 ? "#fff" : "#282828",
                      padding: "12px",
                      height: "100%",
                      width: "100%",
                    }}
                  >
                    {item.label === "Certified Essayer" ? (
                      <Image
                        src="/wagagai-signature-new.png"
                        alt="Certified Essayer Signature"
                        width={120}
                        height={40}
                        style={{ width: "120px", height: "auto", objectFit: "contain" }}
                      />
                    ) : (
                      <CertificateText
                        sx={{ color: index % 2 === 0 ? "black" : "white" }}
                      >
                        {item.value}
                      </CertificateText>
                    )}
                  </Box>
                </Grid>
              </Grid>
            ))}
          </Box>

          <Stack
            direction={{ xs: "column", sm: "row" }} // column on phones, row on larger
            alignItems={{ xs: "center", sm: "end" }}
          >
            {/* Footer Text */}
            <Box mr={3}>
              <Typography variant="body2">
                The information provided in this e-certificate solely applies to
                the genuine Wagagai product with the SKU {sku} and the serial
                number {serialNumber}
              </Typography>
            </Box>

            <Box>
              {" "}
              {/* QR Code */}
              <QRCode
                value={qrValue}
                size={120}
                bgColor="#1C1C1C" // white background
                fgColor="#ffffff" // black QR code
                style={{
                  padding: "8px",
                  background: "#1C1C1C",
                  borderRadius: "8px",
                }}
              />
            </Box>
          </Stack>
        </Box>
      </CertificateWrapper>
    </CertificateContainer>
  );
};

export default Certificate;
