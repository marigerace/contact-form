import "./App.css";
import { Box, styled, ThemeProvider, CssBaseline } from "@mui/material";
import ContactForm from "./ContactForm";
import theme from "./theme";

const AppContainer = styled(Box)(({ theme }) => ({
  display: "grid",
  placeItems: "center",
  minHeight: "100%",
  backgroundColor: theme.palette.background.default,
}));

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppContainer>
        <ContactForm />
      </AppContainer>
    </ThemeProvider>
  );
}

export default App;
