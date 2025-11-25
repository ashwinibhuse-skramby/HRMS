"use client";
import React, { useState, useEffect } from "react";
import Sidebar from "./sidebar/page";
import Navbar from "./navbar/page";
import { Theme, NavItemId } from "./type";

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const [activeItem, setActiveItem] = useState<NavItemId>("dashboard");
  const [theme, setTheme] = useState<Theme>("light");
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      setSidebarOpen(!mobile);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleItemClick = (itemId: string): void => {
    setActiveItem(itemId as NavItemId);
    if (isMobile) setSidebarOpen(false);
  };

  const handleThemeChange = (newTheme: Theme): void => {
    setTheme(newTheme);
    if (newTheme === "dark") {
      document.body.classList.add("dark-theme");
    } else {
      document.body.classList.remove("dark-theme");
    }
  };

  const handleToggleSidebar = () => setSidebarOpen((prev) => !prev);
  const handleCloseSidebar = () => setSidebarOpen(false);

  return (
    <div className="app-container">
      <div className="main-content">
        <Navbar onToggleSidebar={handleToggleSidebar} />
        <Sidebar
          open={sidebarOpen}
          onClose={handleCloseSidebar}
          theme={theme}
          onThemeChange={handleThemeChange}
        />
        <div
          className={`content ${sidebarOpen ? "sidebar-open" : "sidebar-closed"}`}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export default AppLayout;
