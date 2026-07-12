import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../store/AuthContext";

export const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect to login, storing the attempted path to redirect back later
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && (!user || !allowedRoles.includes(user.role))) {
    // Redirect unauthorized user or display Access Denied
    return (
      <div className="flex h-screen items-center justify-center bg-customBg">
        <div className="text-center p-8 bg-white rounded-card border border-customBorder shadow-subtle max-w-md">
          <div className="text-error text-5xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-primaryText mb-2">Access Denied</h2>
          <p className="text-secondaryText mb-6">
            You do not have the permissions required to access this resource.
          </p>
          <Navigate to="/" replace />
        </div>
      </div>
    );
  }

  return children;
};
