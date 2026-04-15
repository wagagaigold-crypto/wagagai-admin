"use client";
import React, { useRef } from "react";
import { Box, Stack, Modal, useTheme, useMediaQuery } from "@mui/material";
import {
  CancelButtonWrapper,
  GeneratedQrSubText,
  GeneratedQrText,
  GenerateQrCodeBodyWrapper,
  SaveButtonWrapper,
} from "./style";
import CloseIcon from "@mui/icons-material/Close";
import IconButton from "@mui/material/IconButton";
import QRCode from "react-qr-code";
import { toPng } from "html-to-image";

interface EditCertificateModalProps {
  open: boolean;
  onClose: () => void;
  qrData: string;
}

const GenerateQrModal: React.FC<EditCertificateModalProps> = ({
  open,
  onClose,
  qrData,
}) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));
  const qrValue = `${process.env.NEXT_PUBLIC_QR_REDIRECT_URL}/${qrData}`;

  // Ref for the QR code container
  const qrRef = useRef<HTMLDivElement>(null);

  // Function to download the QR code as an image
  const downloadQrCode = async () => {
    if (qrRef.current) {
      try {
        const dataUrl = await toPng(qrRef.current);
        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = `${qrData}_qr_code.png`;
        link.click();
      } catch (error) {
        console.error("Error generating QR code image:", error);
      }
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <GenerateQrCodeBodyWrapper>
        {/* Close Icon */}
        <Box display="flex" justifyContent="flex-end">
          <IconButton
            onClick={onClose}
            sx={{ position: "absolute", top: 10, right: 10 }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        {/* QR Code */}
        <GeneratedQrText variant="body1">Generated QR</GeneratedQrText>
        <GeneratedQrSubText variant="body2" marginBottom={4}>
          Scan the code below to view the certificate details:
        </GeneratedQrSubText>

        <Box display="flex" justifyContent="center" my={6}>
          {/* QR Code Container */}
          <div ref={qrRef}>
            <QRCode value={qrValue} size={256} />
          </div>
        </Box>

        {/* Action Buttons */}
        <Stack
          sx={{ marginTop: "38px !important" }}
          direction={isSmallScreen ? "column" : "row"}
          spacing={2}
          alignItems="center"
          justifyContent={isSmallScreen ? "center" : "flex-end"}
        >
          <CancelButtonWrapper variant="outlined" onClick={onClose}>
            Cancel
          </CancelButtonWrapper>

          {/* Save Button */}
          <SaveButtonWrapper
            type="submit"
            onClick={downloadQrCode}
            variant="contained"
          >
            Save QR
          </SaveButtonWrapper>
        </Stack>
      </GenerateQrCodeBodyWrapper>
    </Modal>
  );
};

export default GenerateQrModal;
