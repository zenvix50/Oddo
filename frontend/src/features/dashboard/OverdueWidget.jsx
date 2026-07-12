import React from "react";
import { AlertCircle, Calendar } from "lucide-react";
import { StatusPill } from "../../components/common/StatusPill";

export const OverdueWidget = ({ items = [], isLoading = false }) => {
  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric"
      });
    } catch {
      return dateStr;
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white border border-customBorder rounded-card p-6 shadow-subtle flex flex-col space-y-4 animate-pulse">
        <div className="h-6 bg-slate-100 rounded w-1/3"></div>
        <div className="space-y-3">
          <div className="h-16 bg-slate-50 rounded"></div>
          <div className="h-16 bg-slate-50 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-customBorder rounded-card p-6 shadow-subtle flex flex-col h-full">
      <div className="flex items-center justify-between border-b border-customBorder pb-4 mb-4">
        <h3 className="text-sm font-bold text-primaryText uppercase tracking-wider flex items-center gap-2">
          <AlertCircle className="h-5 w-5 text-error" />
          Overdue Returns
        </h3>
        <span className="text-xs font-bold text-error bg-rose-50 border border-rose-100 px-2 py-0.5 rounded-full">
          {items.length} items late
        </span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-1 max-h-[320px]">
        {items.length > 0 ? (
          items.map((item) => (
            <div
              key={item.id}
              className="p-4 bg-rose-50/30 border border-rose-100 hover:border-error rounded-card flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 transition"
            >
              <div>
                <h4 className="font-bold text-primaryText text-sm">{item.asset_name}</h4>
                <p className="text-xs text-secondaryText font-medium mt-0.5">
                  Serial: <span className="text-primaryText">{item.serial_number}</span> • User: <span className="text-primaryText">{item.user_name}</span>
                </p>
              </div>
              <div className="text-right flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2 border-t sm:border-0 border-rose-100 pt-2 sm:pt-0 mt-2 sm:mt-0">
                <span className="text-xs font-semibold text-error flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  Due {formatDate(item.end_date)}
                </span>
                <span className="text-[10px] font-bold text-white bg-error px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {item.days_overdue} Days Overdue
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 text-secondaryText text-sm font-medium">
            ✅ No overdue returns at this time.
          </div>
        )}
      </div>
    </div>
  );
};
export default OverdueWidget;
