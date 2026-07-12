import React from "react";

export const Input = React.forwardRef(
  (
    {
      label,
      type = "text",
      placeholder = "",
      error = "",
      helperText = "",
      className = "",
      ...props
    },
    ref
  ) => {
    return (
      <div className={`flex flex-col space-y-1.5 w-full ${className}`}>
        {label && (
          <label className="text-sm font-semibold text-primaryText">
            {label}
          </label>
        )}
        <input
          ref={ref}
          type={type}
          placeholder={placeholder}
          className={`w-full px-4 py-2 text-sm border bg-white rounded-card transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primaryAccent focus:border-transparent ${
            error
              ? "border-error focus:ring-error"
              : "border-customBorder"
          }`}
          {...props}
        />
        {error && (
          <p className="text-xs font-medium text-error mt-1">{error}</p>
        )}
        {!error && helperText && (
          <p className="text-xs text-secondaryText mt-1">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
