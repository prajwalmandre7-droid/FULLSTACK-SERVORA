import { Navigate } from "react-router-dom";
import { dashboardPathForRole, getSession } from "../api";

function RequireRole({ roles, children }) {
  const session = getSession();

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  if (!roles.includes(session.user.role)) {
    return <Navigate to={dashboardPathForRole(session.user.role)} replace />;
  }

  return children;
}

export default RequireRole;
