import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

//====Css====
import "./App.css";

//====Components====
import MainComponent from "./Components/MainComponent";

const theme = createTheme({
  typography: {
    fontFamily: '"IBM", sans-serif',
  },
});

function App() {
  return (
    <>
      <div className="app">
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <MainComponent />
        </ThemeProvider>
      </div>
    </>
  );
}

export default App;
