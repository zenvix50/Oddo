import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { Table } from "../../components/common/Table";
import { StatusPill } from "../../components/common/StatusPill";
import { Button } from "../../components/common/Button";
import { Wrench, CheckCircle, HelpCircle } from "lucide-react";

export const Maintenance = () => {
  const [maintenanceAssets, setMaintenanceAssets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [actionLoadingId, setActionLoadingId] = useState(null);

  const fetchMaintenance = async () => {
    setIsLoading(true);
    setApiError("");
    try {
      const response = await api.get("/assets", {
        params: { status: "Under Maintenance" }
      });
      setMaintenanceAssets(response.data);
    } catch (err) {
      setApiError("Failed to load maintenance records. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMaintenance();
  }, []);

  const handleResolve = async (assetId) => {
    setActionLoadingId(assetId);
    setApiError("");
    setSuccessMsg("");
    try {
      // Synchronize status back to Available
      await api.patch(`/assets/${assetId}/status`, null, {
        params: { new_status: "Available" }
      });
      setSuccessMsg("Maintenance request resolved successfully! Asset status is now Available.");
      
      // Reload lists
      await fetchMaintenance();
    } catch (err) {
      setApiError(err.response?.data?.detail || "Could not resolve maintenance request.");
    } finally {
      setActionLoadingId(null);
    }
  };

  const renderRow = (asset) => (
    <tr key={asset.id} className="hover:bg-slate-50 transition-colors duration-150">
      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-primaryText">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-50 text-info rounded-card">
            <Wrench className="h-4 w-4" />
          </div>
          {asset.name}
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-secondaryText font-mono font-semibold">
        {asset.serial_number}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm">
        <StatusPill status={asset.status} />
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-secondaryText">
        {asset.description || "Routine diagnostics checks"}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
        <Button
          size="sm"
          onClick={() => handleResolve(asset.id)}
          isLoading={actionLoadingId === asset.id}
          className="shadow-subtle"
        >
          <CheckCircle className="mr-1.5 h-4 w-4" />
          Resolve & Release
        </Button>
      </td>
    </tr>
  );

  return (
    <div className="space-y-6 font-sans">
      <div>
        <h1 className="text-3xl font-extrabold text-primaryText tracking-tight">
          Maintenance Center
        </h1>
        <p className="text-sm text-secondaryText mt-1">
          Monitor assets undergoing diagnostics, verify resolving actions, and sync resources back to service.
        </p>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-success rounded-card text-xs font-semibold">
          {successMsg}
        </div>
      )}

      {apiError && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-error rounded-card text-xs font-semibold">
          {apiError}
        </div>
      )}

      {isLoading ? (
        <div className="space-y-3 bg-white border border-customBorder rounded-card p-6 shadow-subtle animate-pulse">
          <div className="h-8 bg-slate-100 rounded w-1/4 mb-4"></div>
          {[1, 2].map((i) => (
            <div key={i} className="h-12 bg-slate-50 rounded"></div>
          ))}
        </div>
      ) : (
        <Table
          headers={["Asset Name", "Serial Number", "Status", "Issue Logged", "Action"]}
          data={maintenanceAssets}
          renderRow={renderRow}
          emptyMessage="No assets are currently undergoing maintenance."
        />
      )}
    </div>
  );
};
export default Maintenance;
