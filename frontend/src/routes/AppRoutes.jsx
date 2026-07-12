import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ProtectedRoute } from "./ProtectedRoute";
import { AuthLayout } from "../layouts/AuthLayout";
import { DashboardLayout } from "../layouts/DashboardLayout";
import Login from "../features/auth/Login";
import Signup from "../features/auth/Signup";
import ForgotPassword from "../features/auth/ForgotPassword";
import Dashboard from "../features/dashboard/Dashboard";
import Organization from "../features/organization/Organization";
import Assets from "../features/assets/Assets";
import Maintenance from "../features/maintenance/Maintenance";
import Reports from "../features/reports/Reports";

// Generic Feature View Generator
const ViewPlaceholder = ({ title, desc }) => (
  <div className="p-6 bg-white rounded-card shadow-subtle border border-customBorder">
    <h1 className="text-2xl font-bold text-primaryText mb-2">{title}</h1>
    <p className="text-secondaryText">{desc}</p>
  </div>
);

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes under AuthLayout */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>

      {/* Protected Routes under DashboardLayout */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="organization" element={<Organization />} />
        <Route path="assets" element={<Assets />} />
        <Route path="allocations" element={<ViewPlaceholder title="Allocations" desc="Track assigned assets and custodianship history." />} />
        <Route path="bookings" element={<ViewPlaceholder title="Bookings" desc="Reserve available assets for future projects." />} />
        <Route path="maintenance" element={<Maintenance />} />
        <Route path="audits" element={<ViewPlaceholder title="Audits" desc="Conduct physical inventories and compliance audits." />} />
        <Route path="reports" element={<Reports />} />
        <Route path="notifications" element={<ViewPlaceholder title="Notifications" desc="View real-time alerts for asset requests and system updates." />} />
      </Route>

      {/* Fallback route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
