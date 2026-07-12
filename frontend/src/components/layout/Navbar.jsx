import React from "react";
import { useAuth } from "../../store/AuthContext";
import { Bell, LogOut, Search, User } from "lucide-react";

export const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="h-16 bg-white border-b border-customBorder flex items-center justify-between px-8 shadow-subtle">
      {/* Search Bar */}
      <div className="relative w-64">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </span>
        <input
          type="text"
          placeholder="Search assets, users, audits..."
          className="w-full pl-10 pr-4 py-2 text-sm border border-customBorder rounded-card focus:outline-none focus:ring-2 focus:ring-primaryAccent focus:border-transparent transition-all duration-200"
        />
      </div>

      {/* Profile and Settings */}
      <div className="flex items-center space-x-6">
        <button className="relative p-1 text-slate-400 hover:text-primaryText transition-colors duration-200">
          <Bell className="h-6 w-6" />
          <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-error ring-2 ring-white"></span>
        </button>

        <div className="flex items-center space-x-3 border-l border-customBorder pl-6">
          <div className="flex flex-col text-right">
            <span className="text-sm font-semibold text-primaryText">
              {user?.full_name || "Enterprise User"}
            </span>
            <span className="text-xs text-secondaryText capitalize">
              {user?.role || "Staff"}
            </span>
          </div>
          <div className="h-9 w-9 rounded-full bg-blue-100 flex items-center justify-center text-primaryAccent font-bold">
            <User className="h-5 w-5" />
          </div>
          <button
            onClick={logout}
            className="p-1 text-slate-400 hover:text-error transition-colors duration-200"
            title="Log Out"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
