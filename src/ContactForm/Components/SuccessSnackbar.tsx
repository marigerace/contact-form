import { Alert, Snackbar } from "@mui/material";

interface SuccessSnackbarProps {
  open: boolean;
  onClose: () => void;
}

export const SuccessSnackbar: React.FC<SuccessSnackbarProps> = ({
  open,
  onClose,
}) => (
  <Snackbar
    open={open}
    autoHideDuration={6000}
    onClose={onClose}
    anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
  >
    <Alert onClose={onClose} severity="success" sx={{ width: "100%" }}>
      Form submitted successfully!
    </Alert>
  </Snackbar>
);
