import React, { useEffect, useState } from "react";
import api from "../../services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";
import { BarChart3, TrendingUp, Info } from "lucide-react";

export const Reports = () => {
  const [chartData, setChartData] = useState([]);
  const [pieData, setPieData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Exact color definitions from system requirements
  const colors = {
    Available: "#10B981",         // Success
    Reserved: "#F59E0B",          // Warning
    "Under Maintenance": "#8B5CF6", // Info
    Lost: "#EF4444"               // Error
  };

  useEffect(() => {
    const fetchReportData = async () => {
      setIsLoading(true);
      try {
        const response = await api.get("/assets");
        const assets = response.data;

        // Group assets by status
        const counts = {
          Available: 0,
          Reserved: 0,
          "Under Maintenance": 0,
          Lost: 0
        };

        assets.forEach((asset) => {
          if (counts[asset.status] !== undefined) {
            counts[asset.status]++;
          }
        });

        // Format for BarChart
        const barFormatted = Object.keys(counts).map((key) => ({
          status: key,
          count: counts[key],
          color: colors[key]
        }));
        setChartData(barFormatted);

        // Format for PieChart
        const pieFormatted = Object.keys(counts)
          .filter((key) => counts[key] > 0)
          .map((key) => ({
            name: key,
            value: counts[key],
            color: colors[key]
          }));
        setPieData(pieFormatted);
      } catch (err) {
        console.error("Could not load reports data", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchReportData();
  }, []);

  return (
    <div className="space-y-6 font-sans">
      <div>
        <h1 className="text-3xl font-extrabold text-primaryText tracking-tight">
          System Analytics & Reports
        </h1>
        <p className="text-sm text-secondaryText mt-1">
          Explore real-time data breakdowns, depreciation rates, and utilization analytics across your enterprise assets.
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-3 bg-white border border-customBorder rounded-card p-6 shadow-subtle animate-pulse">
          <div className="h-6 bg-slate-100 rounded w-1/4 mb-4"></div>
          <div className="h-[300px] bg-slate-50 rounded"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Bar Chart Card */}
          <div className="bg-white border border-customBorder rounded-card p-6 shadow-subtle flex flex-col">
            <div className="flex items-center gap-2 border-b border-customBorder pb-3 mb-4">
              <BarChart3 className="h-5 w-5 text-primaryAccent" />
              <h3 className="text-md font-bold text-primaryText">Assets Count by Status</h3>
            </div>
            <div className="h-[300px] w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                  <XAxis dataKey="status" tick={{ fill: "#64748B", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748B", fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#FFFFFF", borderRadius: "12px", border: "1px solid #E2E8F0" }}
                    labelStyle={{ color: "#0F172A", fontWeight: "bold" }}
                  />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie Chart Card */}
          <div className="bg-white border border-customBorder rounded-card p-6 shadow-subtle flex flex-col">
            <div className="flex items-center gap-2 border-b border-customBorder pb-3 mb-4">
              <TrendingUp className="h-5 w-5 text-primaryAccent" />
              <h3 className="text-md font-bold text-primaryText">Utilization Percentage</h3>
            </div>
            <div className="h-[300px] w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: "#FFFFFF", borderRadius: "12px", border: "1px solid #E2E8F0" }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default Reports;
