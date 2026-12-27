import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../app/hooks/useAuth";
import AuthLoading from "./AuthLoading";

export default function ProtectedRoute() {
  const { isAuthenticated, status } = useAuth();

  if (status === "checking") {
    return <AuthLoading />;
  }

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}
