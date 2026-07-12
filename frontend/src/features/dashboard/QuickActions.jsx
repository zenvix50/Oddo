import React from "react";
import { PlusCircle, CalendarPlus, ShieldAlert } from "lucide-react";
import { Button } from "../../components/common/Button";

export const QuickActions = () => {
  const handleAction = (actionName) => {
    alert(`Quick Action triggered: "${actionName}" (feature module integration pending).`);
  };

  return (
    <div className="bg-white border border-customBorder rounded-card p-6 shadow-subtle">
      <h3 className="text-sm font-bold text-primaryText uppercase tracking-wider mb-4">
        Quick Actions Panel
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Button
          variant="outline"
          className="flex items-center justify-center gap-2.5 py-3 border-dashed hover:border-solid text-primaryAccent hover:bg-blue-50"
          onClick={() => handleAction("Register Asset")}
        >
          <PlusCircle className="h-5 w-5" />
          <span>Register New Asset</span>
        </Button>

        <Button
          variant="outline"
          className="flex items-center justify-center gap-2.5 py-3 border-dashed hover:border-solid text-info hover:bg-purple-50"
          onClick={() => handleAction("Book Resource")}
        >
          <CalendarPlus className="h-5 w-5" />
          <span>Book Active Resource</span>
        </Button>

        <Button
          variant="outline"
          className="flex items-center justify-center gap-2.5 py-3 border-dashed hover:border-solid text-warning hover:bg-amber-50"
          onClick={() => handleAction("Raise Maintenance Request")}
        >
          <ShieldAlert className="h-5 w-5" />
          <span>Raise Maintenance Request</span>
        </Button>
      </div>
    </div>
  );
};
export default QuickActions;
