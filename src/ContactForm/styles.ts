import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Paper,
  RadioGroup,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";

export const FormContainer = styled(Box)({
  minHeight: "100vh",
  display: "grid",
  placeItems: "center",
});

export const FormPaper = styled(Paper)(({ theme }) => ({
  width: "100%",
  maxWidth: 760,
  padding: theme.spacing(3),
  borderRadius: theme.spacing(1),
  backgroundColor: theme.palette.custom.surface,
  [theme.breakpoints.up("sm")]: {
    padding: theme.spacing(4),
  },
}));

export const ContactTitle = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(4),
  color: theme.palette.custom.heading,
}));

export const FormGrid = styled("form")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: theme.spacing(2),
  [theme.breakpoints.up("sm")]: {
    gridTemplateColumns: "1fr 1fr",
  },
}));

export const SubmitButton = styled(Button)(({ theme }) => ({
  gridColumn: "span 1",
  marginTop: theme.spacing(2),
  paddingTop: theme.spacing(1.6),
  paddingBottom: theme.spacing(1.6),
  fontSize: 24,
  backgroundColor: theme.palette.custom.button,
  "&:hover": {
    backgroundColor: theme.palette.custom.buttonHover,
  },
  [theme.breakpoints.up("sm")]: {
    gridColumn: "span 2",
  },
}));

export const RadioOptionPaper = styled(Paper)(({ theme }) => ({
  flex: 1,
  paddingLeft: theme.spacing(2),
  paddingRight: theme.spacing(2),
  paddingTop: theme.spacing(1.2),
  paddingBottom: theme.spacing(1.2),
}));

export const ConsentBox = styled(Box)(({ theme }) => ({
  gridColumn: "span 1",
  marginTop: theme.spacing(1),
  [theme.breakpoints.up("sm")]: {
    gridColumn: "span 2",
  },
}));

export const QueryTypeFormControl = styled(FormControl)(({ theme }) => ({
  gridColumn: "span 1",
  marginTop: theme.spacing(1),
  [theme.breakpoints.up("sm")]: {
    gridColumn: "span 2",
  },
}));

export const QueryTypeFormLabel = styled(FormLabel)(({ theme }) => ({
  marginBottom: theme.spacing(1.5),
  color: theme.palette.custom.label,
  "&.Mui-focused": {
    color: theme.palette.custom.label,
  },
}));

export const QueryTypeRadioGroup = styled(RadioGroup)(({ theme }) => ({
  gap: theme.spacing(2),
  flexWrap: "nowrap",
}));
