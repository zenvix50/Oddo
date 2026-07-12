import React from "react";
import { Outlet } from "react-router-dom";

export const AuthLayout = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-customBg px-4 py-12 sm:px-6 lg:px-8 font-sans">
      <div className="flex flex-col items-center justify-center w-full">
        <Outlet />
      </div>
    </div>
  );
};
