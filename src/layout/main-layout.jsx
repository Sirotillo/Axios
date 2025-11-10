import React from "react";
import { Link, Outlet } from "react-router-dom";
import Cookies from "js-cookie";

export const MainLayout = () => {
  const token = Cookies.get("token");

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="w-full bg-white shadow p-4 flex items-center justify-between">
        <Link to={"/"} className="text-lg font-semibold hover:underline">
          Home
        </Link>

        {token ? (
          <Link to={"/profile"} className="hover:underline">
            Profile
          </Link>
        ) : (
          <Link to={"/auth"} className="hover:underline">
            Sign Up
          </Link>
        )}
      </header>

      <main className="flex-1 p-6">
        <Outlet />
      </main>

      <footer className="w-full bg-white shadow p-4 text-center">Footer</footer>
    </div>
  );
};
