import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Root from "./pages/Root";
import Home from "./pages/Home";
import BreweryDetails from "./pages/BreweryDetails";
import ErrorPage from "./pages/ErrorPage";
import Contact from "./pages/Contact";
import Pricing from "./pages/Pricing";
import { ThemeProvider } from "./contexts/ThemeContext";

const App = () => {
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
        {
          path: "pricing",
          element: <Pricing />,
        },
      ],
    },
  ]);
  return (
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
};

export default App;
