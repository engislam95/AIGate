import { createBrowserRouter, Navigate } from "react-router-dom";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardPage from "../../pages/dashboard/DashboardPage";
import ProviderDetailsPage from "../../pages/providers/ProviderDetailsPage";
import ProvidersPage from "../../pages/providers/ProvidersPage";
import ChatPage from "../../pages/chat/ChatPage";

import AuthLayout from "../../layouts/AuthLayout";
import LoginPage from "../../pages/auth/LoginPage";
import RegisterPage from "../../pages/auth/RegisterPage";

import ProtectedRoute from "../../components/shared/ProtectedRoute";
import GuestRoute from "../../components/shared/GuestRoute";

export const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          {
            path: "/dashboard",
            element: <DashboardPage />,
          },
          {
            path: "/providers",
            element: <ProvidersPage />,
          },
          {
            path: "/providers/:providerId",
            element: <ProviderDetailsPage />,
          },
          {
            path: "/chat",
            element: <ChatPage />,
          },
        ],
      },
    ],
  },
  {
    element: <GuestRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: "/login",
            element: <LoginPage />,
          },
          {
            path: "/register",
            element: <RegisterPage />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/dashboard" replace />,
  },
]);
