"use client";
import React from "react";
import Certificate from "../../common/Certificate";
import { CommonDialog } from "../../common/ui/Dialog";
import { useMediaQuery, useTheme } from "@mui/material";
interface EditCertificateModalProps {
  open: boolean;
  onClose: () => void;
  qrData: {
    serialNo: string;
    metalType: string;
    weight: string;
    purity: string;
    manufactureYear: number;
    batchNo: string;
    brand: string;
  };
}

const ViewQr: React.FC<EditCertificateModalProps> = ({
  open,
  onClose,
  qrData,
}) => {
  const theme = useTheme();
  const isTabletOrBelow = useMediaQuery(theme.breakpoints.down("md"));
  return (
    <CommonDialog
      open={open}
      onClose={onClose}
      sx={{
        padding: isTabletOrBelow ? "0px" : "38px",
        borderRadius: "20px",
        background: "#1C1C1C",
        width: isTabletOrBelow ? "100%" : "auto",
        maxWidth: isTabletOrBelow ? "100%" : "80%",
      }}
    >
      <>
        <Certificate
          serialNumber={qrData.serialNo}
          weight={qrData.weight}
          metal={qrData.metalType}
          fineness={qrData.purity}
          year={qrData.manufactureYear}
          batchNumber={qrData.batchNo}
          brand={qrData?.brand}
          sku={"-"}
        />
      </>
    </CommonDialog>
  );
};

export default ViewQr;
