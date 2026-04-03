import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const ProtectedRoute = ({ allowedRoles }: { allowedRoles: string[] }) => {

  const { user, role, loading } = useAuth();

  /* Wait until auth finishes loading */
  if (loading) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  /* If not logged in */
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  /* If role not allowed */
  if (role && !allowedRoles.includes(role)) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;