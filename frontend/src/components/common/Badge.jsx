import React from "react";

export const Badge = ({ children, variant = "neutral", className = "" }) => {
  const base = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide border";
  
  const variants = {
    neutral: "bg-slate-50 border-slate-200 text-slate-600",
    primary: "bg-blue-50 border-blue-200 text-primaryAccent",
    success: "bg-emerald-50 border-emerald-200 text-success",
    warning: "bg-amber-50 border-amber-200 text-warning",
    error: "bg-rose-50 border-rose-200 text-error",
    info: "bg-purple-50 border-purple-200 text-info"
  };

  return (
    <span className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
