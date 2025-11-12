import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ThemeProvider as MuiThemeProvider, createTheme, CssBaseline } from "@mui/material";

import Root from "./pages/Root";
import Home from "./pages/Home";
import BreweryDetails from "./pages/BreweryDetails";
import ErrorPage from "./pages/ErrorPage";
import Contact from "./pages/Contact";
import { useTheme } from "./context/ThemeContext";

const App = () => {
  const { isDarkMode } = useTheme();

  const theme = createTheme({
    palette: {
      mode: isDarkMode ? "dark" : "light",
    },
  });

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Root />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: "",
          element: <Home />,
        },
        {
          path: ":id",
          element: <BreweryDetails />,
        },
        {
          path: "contact",
          element: <Contact />,
        },
      ],
    },
  ]);
  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      <RouterProvider router={router} />
    </MuiThemeProvider>
  );
};

export default App;
