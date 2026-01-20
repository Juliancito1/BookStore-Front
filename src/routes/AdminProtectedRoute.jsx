import { Navigate } from "react-router";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export const AdminProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(UserContext);

  if (loading) {
    return <div>Cargando...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Verificar si el usuario tiene rol de admin
  if (user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
