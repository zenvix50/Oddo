import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import api from "../../services/api";
import { Table } from "../../components/common/Table";
import { StatusPill } from "../../components/common/StatusPill";
import { Button } from "../../components/common/Button";
import { Modal } from "../../components/common/Modal";
import { Input } from "../../components/forms/Input";
import { PlusCircle, Search, Laptop } from "lucide-react";

// Register validation schema
const assetSchema = z.object({
  name: z.string().min(2, "Asset name must be at least 2 characters"),
  serial_number: z.string().min(3, "Serial number must be at least 3 characters"),
  description: z.string().optional(),
  status: z.string().default("Available")
});

export const Assets = () => {
  const [assets, setAssets] = useState([]);
  const [filteredAssets, setFilteredAssets] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [apiError, setApiError] = useState("");
  const [submitLoading, setSubmitLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(assetSchema)
  });

  const fetchAssets = async () => {
    setIsLoading(true);
    setApiError("");
    try {
      const response = await api.get("/assets");
      setAssets(response.data);
      setFilteredAssets(response.data);
    } catch (err) {
      setApiError("Failed to load assets inventory. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  // Filter lists based on searches
  useEffect(() => {
    if (search.trim() === "") {
      setFilteredAssets(assets);
    } else {
      const query = search.toLowerCase();
      setFilteredAssets(
        assets.filter(
          (a) =>
            a.name.toLowerCase().includes(query) ||
            a.serial_number.toLowerCase().includes(query) ||
            (a.description && a.description.toLowerCase().includes(query))
        )
      );
    }
  }, [search, assets]);

  const onRegisterAsset = async (data) => {
    setSubmitLoading(true);
    setApiError("");
    try {
      const payload = {
        ...data,
        status: data.status || "Available"
      };
      await api.post("/assets", payload);
      setIsModalOpen(false);
      reset();
      await fetchAssets();
    } catch (err) {
      setApiError(err.response?.data?.detail || "Could not register new asset.");
    } finally {
      setSubmitLoading(false);
    }
  };

  const renderRow = (asset) => (
    <tr key={asset.id} className="hover:bg-slate-50 transition-colors duration-150">
      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-primaryText">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 text-primaryAccent rounded-card">
            <Laptop className="h-4 w-4" />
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
      <td className="px-6 py-4 text-sm text-secondaryText max-w-xs truncate">
        {asset.description || "—"}
      </td>
    </tr>
  );

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-primaryText tracking-tight">
            Assets Inventory
          </h1>
          <p className="text-sm text-secondaryText mt-1">
            Track, audit, register, and manage your organization's physical resources.
          </p>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 self-start sm:self-auto shadow-subtle"
        >
          <PlusCircle className="h-5 w-5" />
          <span>Register Asset</span>
        </Button>
      </div>

      {apiError && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-error rounded-card text-xs font-semibold">
          {apiError}
        </div>
      )}

      {/* Filters & search */}
      <div className="flex items-center justify-between gap-4 bg-white border border-customBorder rounded-card p-4 shadow-subtle">
        <div className="relative w-full max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="h-5 w-5 text-slate-400" />
          </span>
          <input
            type="text"
            placeholder="Search by name, serial, or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm border border-customBorder rounded-card focus:outline-none focus:ring-2 focus:ring-primaryAccent focus:border-transparent transition-all duration-200"
          />
        </div>
      </div>

      {/* Assets inventory table */}
      {isLoading ? (
        <div className="space-y-3 bg-white border border-customBorder rounded-card p-6 shadow-subtle animate-pulse">
          <div className="h-8 bg-slate-100 rounded w-1/4 mb-4"></div>
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-12 bg-slate-50 rounded"></div>
          ))}
        </div>
      ) : (
        <Table
          headers={["Asset Name", "Serial Number", "Status", "Description"]}
          data={filteredAssets}
          renderRow={renderRow}
          emptyMessage="No assets match your search."
        />
      )}

      {/* Asset register modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Register New Enterprise Asset"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsModalOpen(false)} disabled={submitLoading}>
              Cancel
            </Button>
            <Button onClick={handleSubmit(onRegisterAsset)} isLoading={submitLoading}>
              Save Asset
            </Button>
          </>
        }
      >
        <form onSubmit={handleSubmit(onRegisterAsset)} className="space-y-4">
          <Input
            label="Asset Name"
            placeholder="e.g. MacBook Pro M3 Max"
            error={errors.name?.message}
            {...register("name")}
          />
          <Input
            label="Serial Number"
            placeholder="e.g. MAC-M3-90928"
            error={errors.serial_number?.message}
            {...register("serial_number")}
          />
          <Input
            label="Description"
            placeholder="e.g. Assigned to engineering design team"
            error={errors.description?.message}
            {...register("description")}
          />
          <div className="flex flex-col space-y-1.5 w-full">
            <label className="text-sm font-semibold text-primaryText">Status</label>
            <select
              {...register("status")}
              className="w-full px-4 py-2 text-sm border bg-white border-customBorder rounded-card focus:outline-none focus:ring-2 focus:ring-primaryAccent"
            >
              <option value="Available">Available</option>
              <option value="Reserved">Reserved</option>
              <option value="Under Maintenance">Under Maintenance</option>
            </select>
          </div>
        </form>
      </Modal>
    </div>
  );
};
export default Assets;
