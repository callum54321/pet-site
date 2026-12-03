import React from "react";
import { Outlet } from "react-router";
import Header from "./Header";

const MainLayout = () => {
  return (
    <div className="app-container flex flex-col h-screen">
      <header>
        <Header />
      </header>
      <main className="flex-1 overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
