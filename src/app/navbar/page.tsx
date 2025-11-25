"use client";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import ProfilePopup from "./ProfilePopup/page";
import "./style.css";
import Link from "next/link";
import SearchBar from "@/components/ui/coustum-search-bar/SearchBar";

interface UserProfile {
  name: string;
  role: string;
  avatar?: string;
  email?: string;
}

interface NavbarProps {
  user?: UserProfile;
  greeting?: string;
  timeOfDay?: string;
  onSearchChange?: (searchTerm: string) => void;
  onNotificationClick?: () => void;
  onProfileView?: () => void;
  onSettings?: () => void;
  onLogout?: () => void;
  searchPlaceholder?: string;
  onToggleSidebar?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({
  user = {
    name: "Robert Allen",
    role: "HR Manager",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    email: "robert.allen@company.com",
  },
  greeting = "Hello Robert",
  timeOfDay = "Good Morning",
  onSearchChange,
  onNotificationClick,
  onProfileView,
  onSettings,
  onLogout,
  searchPlaceholder = "Search",
  onToggleSidebar,
}) => {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [isMobile, setIsMobile] = useState(false);
  const [isProfilePopupOpen, setIsProfilePopupOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchTerm(value);
    onSearchChange?.(value);
  };

  const handleNotificationClick = () => {
    onNotificationClick?.();
    router.push("/navbar/NotificationList");
  };

  const handleProfileClick = () => {
    setIsProfilePopupOpen(!isProfilePopupOpen);
  };

  const handleProfilePopupClose = () => {
    setIsProfilePopupOpen(false);
  };

  const getFirstName = (fullName: string): string => {
    return fullName.split(" ")[0];
  };

  const getProfilePopupPosition = () => {
    if (profileRef.current) {
      const rect = profileRef.current.getBoundingClientRect();
      return {
        top: rect.bottom + 8,
        right: window.innerWidth - rect.right,
      };
    }
    return { top: 70, right: 25 };
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          {/* Mobile Menu Toggle */}
          {isMobile && (
            <button
              className="navbar-toggle"
              onClick={onToggleSidebar}
              aria-label="Toggle sidebar"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 12h18M3 6h18M3 18h18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          )}

          {/* Left Section - Greeting */}
          <div className="navbar-left">
            <div className="greeting-section">
              <h1 className="greeting-text">
                <span className="wave-emoji">👋</span>
                {greeting}
              </h1>
              <p className="time-text">{timeOfDay}</p>
            </div>
          </div>

          {/* Center Section - Search */}
          <div className="navbar-center">
            {/* <div className="search-container">
              <div className="search-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <input
                type="text"
                className="search-input"
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div> */}
            <SearchBar
              placeholder="Search"
              value={searchTerm}
              onChange={handleSearchChange} 
             
                    />
          </div>

          {/* Right Section - Actions */}
          <div className="navbar-right">
            {/* Notifications */}
            <button
              className="notification-button"
              onClick={handleNotificationClick}
              aria-label="Notifications"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* Profile */}
            <div
              ref={profileRef}
              className="profile-container"
              onClick={handleProfileClick}
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="profile-avatar"
              />
              {!isMobile && (
                <>
                  <div className="profile-info">
                    <span className="profile-name">
                      {getFirstName(user.name)}
                    </span>
                    <span className="profile-role">{user.role}</span>
                  </div>
                  <svg
                    className="dropdown-icon"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M6 9L12 15L18 9"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Profile Popup */}
      <ProfilePopup
        user={user}
        isOpen={isProfilePopupOpen}
        onClose={handleProfilePopupClose}
        onProfileView={onProfileView}
        onSettings={onSettings}
        onLogout={onLogout}
        position={getProfilePopupPosition()}
      />
    </>
  );
};

export default Navbar;