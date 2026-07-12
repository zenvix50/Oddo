import React from "react";

export const KPICard = ({ title, value, icon: Icon, color = "primaryAccent", description = "" }) => {
  // Map color to styling classes
  const colorMap = {
    primaryAccent: {
      bg: "bg-blue-50 text-primaryAccent",
      border: "border-blue-100",
      bar: "bg-primaryAccent"
    },
    success: {
      bg: "bg-emerald-50 text-success",
      border: "border-emerald-100",
      bar: "bg-success"
    },
    warning: {
      bg: "bg-amber-50 text-warning",
      border: "border-amber-100",
      bar: "bg-warning"
    },
    error: {
      bg: "bg-rose-50 text-error",
      border: "border-rose-100",
      bar: "bg-error"
    },
    info: {
      bg: "bg-purple-50 text-info",
      border: "border-purple-100",
      bar: "bg-info"
    }
  };

  const currentTheme = colorMap[color] || colorMap.primaryAccent;

  return (
    <div className="bg-white border border-customBorder rounded-card p-6 shadow-subtle flex flex-col justify-between hover:translate-y-[-2px] transition-all duration-200">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-secondaryText uppercase tracking-wider">
          {title}
        </span>
        <div className={`p-2.5 rounded-card border ${currentTheme.bg} ${currentTheme.border}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-3xl font-extrabold text-primaryText tracking-tight">
          {value}
        </h3>
        {description && (
          <p className="text-xs text-secondaryText mt-1 font-medium">{description}</p>
        )}
      </div>
      
      {/* Visual Accent bar at the bottom */}
      <div className="w-full h-1 bg-slate-100 rounded-full mt-4 overflow-hidden">
        <div className={`h-full w-2/3 ${currentTheme.bar} rounded-full`} />
      </div>
    </div>
  );
};
export default KPICard;
