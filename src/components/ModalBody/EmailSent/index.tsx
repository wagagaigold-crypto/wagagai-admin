"use client";
import React from "react";
import { Box, Stack, Modal } from "@mui/material";
import { CancelButtonWrapper, DeleteSubText, DeleteText } from "./style";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

interface DeleteCertificateModalProps {
  open: boolean;
  onClose: () => void;
  loading: boolean;
}

const EmailSentModal: React.FC<DeleteCertificateModalProps> = ({
  open,
  onClose,
  loading,
}) => {
  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          bgcolor: "background.paper",
          borderRadius: 2,
          boxShadow: 24,
          p: 4,
          maxWidth: 400,
          width: "100%",
        }}
      >
        {/* Close Icon */}
        <Box display="flex" justifyContent="flex-end">
          <IconButton
            onClick={onClose}
            sx={{ position: "absolute", top: 10, right: 10 }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        {/* Modal Content */}
        <DeleteText variant="body1" mb={2}>
          Email Sent
        </DeleteText>
        <DeleteSubText variant="body2" mb={4}>
          A password reset link has been sent to your email address. Please
          check your inbox to continue.
        </DeleteSubText>

        {/* Action Buttons */}
        <Stack direction="row" justifyContent="center" spacing={2}>
          <CancelButtonWrapper variant="outlined" onClick={onClose}>
            Ok
          </CancelButtonWrapper>
        </Stack>
      </Box>
    </Modal>
  );
};

export default EmailSentModal;
