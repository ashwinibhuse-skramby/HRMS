"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation"; 
import "bootstrap/dist/css/bootstrap.min.css";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import CallIcon from "@mui/icons-material/Call";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PaymentsIcon from "@mui/icons-material/Payments";
import WorkIcon from "@mui/icons-material/Work";
import PersonIcon from "@mui/icons-material/Person";
import DescriptionIcon from "@mui/icons-material/Description";
import EventIcon from "@mui/icons-material/Event";
import SettingsIcon from "@mui/icons-material/Settings";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

import "./style.css";

// Type definitions
interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ fontSize: "small"; className: string }>;
  href: string;
}

interface SidebarProps {
  theme?: "light" | "dark";
  onThemeChange?: (theme: "light" | "dark") => void;
  open?: boolean;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  theme = "light",
  onThemeChange,
  open = true,
  onClose,
}) => {
  const pathname = usePathname();

  const navItems: NavItem[] = [
    { id: "dashboard", label: "Dashboard", icon: DashboardIcon, href: "/dashboard" },
    { id: "employees", label: "All Employees", icon: PeopleIcon, href: "/employees" },
    { id: "departments", label: "All Departments", icon: CallIcon, href: "/departments" },
    { id: "attendance", label: "Attendance", icon: CalendarMonthIcon, href: "/attendance" },
    { id: "payroll", label: "Payroll", icon: PaymentsIcon, href: "/payroll" },
    { id: "jobs", label: "Jobs", icon: WorkIcon, href: "/jobs" },
    { id: "candidates", label: "Candidates", icon: PersonIcon, href: "/candidates" },
    { id: "leaves", label: "Leaves", icon: DescriptionIcon, href: "/leaves" },
    { id: "holidays", label: "Holidays", icon: EventIcon, href: "/holidays" },
    { id: "settings", label: "Settings", icon: SettingsIcon, href: "/settings" },
  ];

  const ThemeToggle: React.FC = () => (
    <div className="theme-toggle mt-auto pt-3">
      <div className="d-flex gap-2">
        <button
          className={`btn ${theme === "light" ? "btn-light-theme" : "btn-dark-theme"} flex-fill d-flex align-items-center justify-content-center`}
          onClick={() => onThemeChange?.("light")}
          type="button"
        >
          <LightModeIcon fontSize="small" className="me-1" />
          Light
        </button>
        <button
          className={`btn ${theme === "dark" ? "btn-light-theme" : "btn-dark-theme"} flex-fill d-flex align-items-center justify-content-center`}
          onClick={() => onThemeChange?.("dark")}
          type="button"
        >
          <DarkModeIcon fontSize="small" className="me-1" />
          Dark
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`sidebar-overlay${open ? " open" : ""}`}
        onClick={onClose}
        style={{ display: open ? "block" : "none" }}
      />
      <div
        className={`sidebar d-flex flex-column p-3${open ? " open" : ""}`}
        style={{ left: open ? 0 : "-380px" }}
      >
        {/* Close button for mobile */}
        <div className="sidebar-close-mobile">
          <button
            className="sidebar-close-btn"
            aria-label="Close Sidebar"
            onClick={onClose}
            type="button"
          >
            ✕
          </button>
        </div>

        <div className="sidebar-header mb-4 d-flex align-items-center">
          <span className="sidebar-logo me-2">∞</span>
          <span className="sidebar-title">HRMS</span>
        </div>

        <ul className="nav nav-pills flex-column mb-auto sidebar-nav">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = pathname === item.href; 

            return (
              <li key={item.id} className="nav-item mb-1">
                <Link
                  href={item.href}
                  className={`nav-link d-flex align-items-center ${isActive ? "active" : ""}`}
                  onClick={onClose} 
                >
                  <IconComponent fontSize="small" className="me-2" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <ThemeToggle />
      </div>
    </>
  );
};

export default Sidebar;
