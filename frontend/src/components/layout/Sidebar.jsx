import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  FolderKanban,
  UserCheck,
  CalendarCheck,
  Wrench,
  ShieldCheck,
  BarChart3,
  BellRing
} from "lucide-react";

const navItems = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  { path: "/organization", label: "Organization", icon: Building2 },
  { path: "/assets", label: "Assets", icon: FolderKanban },
  { path: "/allocations", label: "Allocations", icon: UserCheck },
  { path: "/bookings", label: "Bookings", icon: CalendarCheck },
  { path: "/maintenance", label: "Maintenance", icon: Wrench },
  { path: "/audits", label: "Audits", icon: ShieldCheck },
  { path: "/reports", label: "Reports", icon: BarChart3 },
  { path: "/notifications", label: "Notifications", icon: BellRing }
];

export const Sidebar = () => {
  return (
    <aside className="w-64 bg-white border-r border-customBorder min-h-screen flex flex-col shadow-subtle rounded-r-card">
      <div className="h-16 flex items-center px-6 border-b border-customBorder">
        <span className="text-xl font-bold text-primaryAccent tracking-tight flex items-center gap-2">
          <FolderKanban className="h-6 w-6" />
          AssetFlow
        </span>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center px-4 py-3 text-sm font-medium rounded-card transition-all duration-200 group ${
                  isActive
                    ? "bg-blue-50 text-primaryAccent"
                    : "text-secondaryText hover:bg-slate-50 hover:text-primaryText"
                }`
              }
            >
              <Icon className="mr-3 h-5 w-5 flex-shrink-0" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};
