import React, { useEffect, useState } from "react";
import { dashboardService } from "./dashboardService";
import { KPICard } from "./KPICard";
import { QuickActions } from "./QuickActions";
import { OverdueWidget } from "./OverdueWidget";
import { UpcomingReturnsWidget } from "./UpcomingReturnsWidget";
import {
  CheckCircle,
  Package,
  Wrench,
  BookmarkCheck,
  ArrowLeftRight,
  AlertTriangle
} from "lucide-react";

export const Dashboard = () => {
  const [kpis, setKpis] = useState(null);
  const [overdueReturns, setOverdueReturns] = useState([]);
  const [upcomingReturns, setUpcomingReturns] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      setIsLoading(true);
      setError("");
      try {
        // Parallel data fetching using Promise.all
        const [kpiData, overdueData, upcomingData] = await Promise.all([
          dashboardService.getKPIs(),
          dashboardService.getOverdueReturns(),
          dashboardService.getUpcomingReturns()
        ]);
        
        setKpis(kpiData);
        setOverdueReturns(overdueData);
        setUpcomingReturns(upcomingData);
      } catch (err) {
        setError("Failed to fetch dashboard data. Please try again later.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (error) {
    return (
      <div className="p-6 bg-rose-50 border border-rose-200 text-error rounded-card text-sm font-semibold">
        {error}
      </div>
    );
  }

  // Render skeleton screens if data is loading
  const renderKpiSkeletons = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="bg-white border border-customBorder rounded-card p-6 shadow-subtle animate-pulse space-y-4">
          <div className="flex justify-between">
            <div className="h-4 bg-slate-100 rounded w-1/2"></div>
            <div className="h-8 w-8 bg-slate-100 rounded-card"></div>
          </div>
          <div className="h-8 bg-slate-100 rounded w-1/3"></div>
          <div className="h-1 bg-slate-100 rounded w-full"></div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-8 font-sans">
      <div>
        <h1 className="text-3xl font-extrabold text-primaryText tracking-tight">
          Dashboard Overview
        </h1>
        <p className="text-sm text-secondaryText mt-1">
          Real-time metrics, quick utility actions, and custodianship returns summary.
        </p>
      </div>

      {/* Row 1: KPI Stat Cards */}
      {isLoading || !kpis ? (
        renderKpiSkeletons()
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
          <KPICard
            title="Available"
            value={kpis.assets_available}
            icon={CheckCircle}
            color="success"
            description="Ready to assign"
          />
          <KPICard
            title="Allocated"
            value={kpis.assets_allocated}
            icon={Package}
            color="primaryAccent"
            description="Currently in use"
          />
          <KPICard
            title="Maintenance"
            value={kpis.maintenance_today}
            icon={Wrench}
            color="info"
            description="Undergoing repairs"
          />
          <KPICard
            title="Active Bookings"
            value={kpis.active_bookings}
            icon={BookmarkCheck}
            color="primaryAccent"
            description="Reserved resources"
          />
          <KPICard
            title="Pending Transfers"
            value={kpis.pending_transfers}
            icon={ArrowLeftRight}
            color="warning"
            description="Awaiting approval"
          />
          <KPICard
            title="Upcoming Returns"
            value={kpis.upcoming_returns_count}
            icon={AlertTriangle}
            color="warning"
            description="Due within 7 days"
          />
        </div>
      )}

      {/* Row 2: Quick Actions */}
      <QuickActions />

      {/* Row 3: Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="h-full">
          <OverdueWidget items={overdueReturns} isLoading={isLoading} />
        </div>
        <div className="h-full">
          <UpcomingReturnsWidget items={upcomingReturns} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
