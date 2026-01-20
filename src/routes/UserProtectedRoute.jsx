import { Navigate } from "react-router";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export const UserProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(UserContext);

  if (loading) {
    return <div>Cargando...</div>;
  }

  return <>{user ? children : <Navigate to="/login" replace />}</>;
};
