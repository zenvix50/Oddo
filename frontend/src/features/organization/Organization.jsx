import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { Table } from "../../components/common/Table";
import { Badge } from "../../components/common/Badge";
import { Building2, Users, User } from "lucide-react";

export const Organization = () => {
  const [departments, setDepartments] = useState([
    { id: 1, name: "IT Department", code: "IT-DEPT", head: "David Head" },
    { id: 2, name: "Operations", code: "OPS-DEPT", head: "Sarah Manager" },
    { id: 3, name: "Finance", code: "FIN-DEPT", head: "Emily Employee" }
  ]);
  const [employees, setEmployees] = useState([
    { id: 1, name: "System Admin", email: "admin@assetflow.com", role: "Admin", status: "Active" },
    { id: 2, name: "Sarah Manager", email: "manager@assetflow.com", role: "Asset Manager", status: "Active" },
    { id: 3, name: "David Head", email: "head@assetflow.com", role: "Department Head", status: "Active" },
    { id: 4, name: "Emily Employee", email: "employee@assetflow.com", role: "Employee", status: "Active" }
  ]);

  const renderDeptRow = (dept) => (
    <tr key={dept.id} className="hover:bg-slate-50 transition-colors duration-150">
      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-primaryText">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 text-primaryAccent rounded-card">
            <Building2 className="h-4 w-4" />
          </div>
          {dept.name}
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-secondaryText font-mono font-semibold">
        {dept.code}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-secondaryText">
        {dept.head}
      </td>
    </tr>
  );

  const renderEmpRow = (emp) => (
    <tr key={emp.id} className="hover:bg-slate-50 transition-colors duration-150">
      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-primaryText">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-slate-100 text-slate-500 rounded-full">
            <User className="h-4 w-4" />
          </div>
          {emp.name}
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-secondaryText">
        {emp.email}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm">
        <Badge variant={emp.role === "Admin" ? "primary" : emp.role === "Asset Manager" ? "info" : emp.role === "Department Head" ? "warning" : "neutral"}>
          {emp.role}
        </Badge>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm">
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
          {emp.status}
        </span>
      </td>
    </tr>
  );

  return (
    <div className="space-y-8 font-sans">
      <div>
        <h1 className="text-3xl font-extrabold text-primaryText tracking-tight">
          Organization Setup
        </h1>
        <p className="text-sm text-secondaryText mt-1">
          Configure company departments, locations, and view employees by administrative roles.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Departments Table */}
        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center gap-2 border-b border-customBorder pb-3">
            <Building2 className="h-5 w-5 text-primaryAccent" />
            <h3 className="text-md font-bold text-primaryText">Departments Roster</h3>
          </div>
          <Table
            headers={["Name", "Code", "Manager"]}
            data={departments}
            renderRow={renderDeptRow}
          />
        </div>

        {/* Right Side: Employees Table */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2 border-b border-customBorder pb-3">
            <Users className="h-5 w-5 text-primaryAccent" />
            <h3 className="text-md font-bold text-primaryText">Team Members & RBAC Roles</h3>
          </div>
          <Table
            headers={["Name", "Email", "System Role", "Status"]}
            data={employees}
            renderRow={renderEmpRow}
          />
        </div>
      </div>
    </div>
  );
};
export default Organization;
