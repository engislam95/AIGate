import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../app/hooks/useAuth";
import AuthLoading from "./AuthLoading";

export default function GuestRoute() {
  const { isAuthenticated, status } = useAuth();

  if (status === "checking") {
    return <AuthLoading />;
  }

  return isAuthenticated ? <Navigate to="/dashboard" replace /> : <Outlet />;
}
