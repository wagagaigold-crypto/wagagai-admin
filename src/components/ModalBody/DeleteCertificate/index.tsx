"use client";
import React from "react";
import { Box, Stack, Modal, CircularProgress } from "@mui/material";
import {
  CancelButtonWrapper,
  DeleteButtonWrapper,
  DeleteSubText,
  DeleteText,
} from "./style";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

interface DeleteCertificateModalProps {
  open: boolean;
  onClose: () => void;
  onDelete: () => void;
  loading: boolean;
}

const DeleteCertificateModal: React.FC<DeleteCertificateModalProps> = ({
  open,
  onClose,
  onDelete,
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
          p: { xs: 2, sm: 3, md: 4 }, // padding adjusts per screen
          width: "90%", // use percentage for mobile
          maxWidth: { xs: 320, sm: 400, md: 400, lg: 400 }, // scales on bigger screens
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
          Delete Certificate
        </DeleteText>
        <DeleteSubText variant="body2" mb={4}>
          Are you sure you want to delete this certificate? This action cannot
          be undone.
        </DeleteSubText>

        {/* Action Buttons */}
        <Stack direction="row" justifyContent="flex-end" spacing={2}>
          <CancelButtonWrapper variant="outlined" onClick={onClose}>
            Cancel
          </CancelButtonWrapper>
          <DeleteButtonWrapper
            variant="contained"
            onClick={onDelete}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : "Delete"}{" "}
          </DeleteButtonWrapper>
        </Stack>
      </Box>
    </Modal>
  );
};

export default DeleteCertificateModal;
