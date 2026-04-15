import * as React from "react";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import {
  Box,
  useMediaQuery,
  useTheme,
  IconButton,
  SxProps,
  Theme,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

interface CommonModalProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactElement;
  sx?: SxProps<Theme>;
}

const CommonDialog = ({ open, onClose, children, sx }: CommonModalProps) => {
  return (
    <>
      <Dialog
        fullWidth
        open={open}
        onClose={onClose}
        PaperProps={{
          sx: sx,
        }}
      >
        <DialogContent sx={{ padding: 0 }}>
          {/* Close button */}
          <IconButton
            style={{ color: "#D4A017" }}
            size="small"
            onClick={onClose}
            sx={{ position: "absolute", top: 8, right: 8 }}
          >
            <CloseIcon fontSize="medium" />
          </IconButton>

          {/* Dynamic content passed as children */}
          <Box>{children}</Box>
        </DialogContent>
      </Dialog>
    </>
  );
};

export { CommonDialog };
