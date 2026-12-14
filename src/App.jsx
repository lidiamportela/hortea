import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./components/layouts/MainLayout";
import Homepage from "./pages/Homepage";
import ErrorPage from "./pages/ErrorPage";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout  />,
    children: [
      { path: "/", element: <Homepage /> },
      { path: "*", element: <ErrorPage /> }, // endereços que não existem
    ],
  },
]);

function App() {
  return <RouterProvider router={routes} />;
}

export default App;