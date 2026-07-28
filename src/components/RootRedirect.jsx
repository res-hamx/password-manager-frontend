import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function RootRedirect() {
  const { user, isInitializing } = useAuth();

  if (isInitializing) {
    return (
      <div className="page-loader">
        <span className="spinner spinner--dark" />
      </div>
    );
  }

  return <Navigate to={user ? "/dashboard" : "/login"} replace />;
}

export default RootRedirect;
