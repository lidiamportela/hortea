import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./components/layouts/MainLayout";
import Homepage from "./pages/Homepage";
import ErrorPage from "./pages/ErrorPage";
import Signup from "./pages/auth/Signup";
import Login from "./pages/auth/Login";
import ProtectedRoute from "./components/layouts/ProtectedRoute";
import NotAuthorized from "./pages/NotAuthorized";
import ManagerPage from "./pages/ManagerPage";
import MenuPage from "./pages/MenuPage";
import KitchenPage from "./pages/KitchenPage";
import { AuthProvider } from "./contexts/AuthContext";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "/", element: <Homepage /> },
      { path: "/signup", element: <Signup /> },
      { path: "/login", element: <Login /> },
      {
        element: <ProtectedRoute allowedRoles={["manager"]} />,
        children: [{ path: "/manager", element: <ManagerPage /> }],
      },
      {
        element: <ProtectedRoute allowedRoles={["customer"]} />,
        children: [{ path: "/menu", element: <MenuPage /> }],
      },
      {
        element: <ProtectedRoute allowedRoles={["kitchen"]} />,
        children: [{ path: "/kitchen", element: <KitchenPage /> }],
      },
      { path: "/not-authorized", element: <NotAuthorized /> },
      { path: "*", element: <ErrorPage /> }, // endereços que não existem
    ],
  },
]);

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={routes} />
    </AuthProvider>
  );
}

export default App;