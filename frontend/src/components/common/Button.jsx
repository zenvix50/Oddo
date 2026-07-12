import React from "react";

export const Button = ({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  isLoading = false,
  onClick,
  ...props
}) => {
  const baseStyle =
    "inline-flex items-center justify-center font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-card";

  const variants = {
    primary: "bg-primaryAccent hover:bg-blue-700 text-white focus:ring-primaryAccent",
    secondary: "bg-slate-100 hover:bg-slate-200 text-primaryText focus:ring-slate-400",
    outline: "border border-customBorder hover:bg-slate-50 text-primaryText focus:ring-slate-400",
    danger: "bg-error hover:bg-red-600 text-white focus:ring-error",
    ghost: "hover:bg-slate-100 text-secondaryText hover:text-primaryText focus:ring-slate-400"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base"
  };

  return (
    <button
      type={type}
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || isLoading}
      onClick={onClick}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  );
};
