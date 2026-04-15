import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    custom: {
      heading: string;
      label: string;
      button: string;
      buttonHover: string;
      surface: string;
    };
  }
  interface PaletteOptions {
    custom: {
      heading: string;
      label: string;
      button: string;
      buttonHover: string;
      surface?: string;
    };
  }
}

const theme = createTheme({
  palette: {
    primary: {
      main: "#aa3bff",
    },
    background: {
      default: "#dff3ea",
      paper: "#ffffff",
    },
    text: {
      primary: "#6b6375",
      secondary: "#08060d",
    },
    divider: "#e5e4e7",
    custom: {
      heading: "#24353a",
      label: "#4b5b60",
      button: "#0f7f6d",
      buttonHover: "#0c6a5b",
      surface: "#ffffff",
    },
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: "system-ui, 'Segoe UI', Roboto, sans-serif",
    h4: {
      fontWeight: 700,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 8,
        },
      },
    },
    MuiFormLabel: {
      styleOverrides: {
        root: {
          fontSize: 16,
          fontWeight: 500,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: {
          borderRadius: 8,
        },
      },
    },
  },
});

export default theme;
