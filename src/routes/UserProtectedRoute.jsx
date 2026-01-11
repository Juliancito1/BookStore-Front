import { Navigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

export const UserProtectedRoute = ({ children }) => {
  const { user } = useUser();
  return <>{user ? children : <Navigate to="/login" replace />}</>;
};
