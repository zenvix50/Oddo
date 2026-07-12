import React from "react";
import { Badge } from "./Badge";

export const StatusPill = ({ status }) => {
  const normalized = status?.toLowerCase() || "";

  // Exact mappings from request requirements:
  // Success: Available / Verified / Approved
  // Warning: Reserved / Pending
  // Error: Lost / Rejected / Overdue
  // Info: Under Maintenance
  let variant = "neutral";
  if (["available", "verified", "approved"].includes(normalized)) {
    variant = "success";
  } else if (["reserved", "pending"].includes(normalized)) {
    variant = "warning";
  } else if (["lost", "rejected", "overdue"].includes(normalized)) {
    variant = "error";
  } else if (["under maintenance", "maintenance", "info"].includes(normalized)) {
    variant = "info";
  }

  return (
    <Badge variant={variant} className="capitalize">
      {status}
    </Badge>
  );
};
