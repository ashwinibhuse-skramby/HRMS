'use client'
import React, { useRef, useEffect } from 'react';
import './style.css';
import Link from 'next/link';

interface UserProfile {
  name: string;
  role: string;
  avatar?: string;
  email?: string;
}

interface ProfilePopupProps {
  user: UserProfile;
  isOpen: boolean;
  onClose: () => void;
  onProfileView?: () => void;
  onSettings?: () => void;
  onLogout?: () => void;
  position?: { top: number; right: number };
}

const ProfilePopup: React.FC<ProfilePopupProps> = ({
  user,
  isOpen,
  onClose,
  onProfileView,
  onSettings,
  onLogout,
  position
}) => {
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscapeKey);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const popupStyle = position
    ? { top: `${position.top}px`, right: `${position.right}px` }
    : {};

  return (
    <div className="profile-popup-overlay">
      <div
        ref={popupRef}
        className="profile-popup"
        style={popupStyle}
      >
        {/* Profile Header */}
        <div className="profile-popup-header">
          <div className="profile-popup-avatar">
            <img
              src={user.avatar}
              alt={user.name}
              className="profile-popup-avatar-image"
            />
          </div>
          <div className="profile-popup-info">
            <h3 className="profile-popup-name">{user.name}</h3>
            <p className="profile-popup-role">{user.role}</p>
            {user.email && (
              <p className="profile-popup-email">{user.email}</p>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="profile-popup-divider"></div>

        {/* Menu Items */}
        <div className="profile-popup-menu">
          <button
            className="profile-popup-menu-item"
            onClick={() => {
              onProfileView?.();
              onClose();
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="profile-popup-menu-icon">
              <path
                d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span>My Profile</span>
          </button>

          <Link style={{ textDecoration: 'none' }} href="/settings">
            <button
              className="profile-popup-menu-item"
              onClick={() => {
                onSettings?.();
                onClose();
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="profile-popup-menu-icon">
                <path
                  d="M12.22 2H11.78C11.2496 2 10.8 2.44961 10.8 3V4.18C10.8 4.43766 10.6229 4.64818 10.39 4.738C9.87 4.96 9.39 5.25 8.95 5.59C8.7486 5.73743 8.48422 5.73743 8.28279 5.59L7.34 4.86C6.93178 4.54086 6.32822 4.54086 5.92 4.86L5.5 5.28C5.18086 5.68822 5.18086 6.29178 5.5 6.7L6.23 7.64C6.37743 7.84142 6.37743 8.10581 6.23 8.307C5.89 8.75 5.6 9.23 5.38 9.75C5.29018 9.98292 5.07966 10.16 4.822 10.16H3.64C3.11 10.16 2.66 10.6096 2.66 11.14V12.86C2.66 13.3904 3.11 13.84 3.64 13.84H4.822C5.07966 13.84 5.29018 14.0171 5.38 14.25C5.6 14.77 5.89 15.25 6.23 15.69C6.37743 15.8914 6.37743 16.1558 6.23 16.357L5.5 17.3C5.18086 17.7082 5.18086 18.3118 5.5 18.72L5.92 19.14C6.32822 19.4591 6.93178 19.4591 7.34 19.14L8.28 18.41C8.48142 18.2626 8.74581 18.2626 8.947 18.41C9.387 18.75 9.867 19.04 10.387 19.26C10.6199 19.3498 10.797 19.5603 10.797 19.818V21C10.797 21.5304 11.2466 21.98 11.777 21.98H12.497C13.0274 21.98 13.477 21.5304 13.477 21V19.818C13.477 19.5603 13.6541 19.3498 13.887 19.26C14.407 19.04 14.887 18.75 15.327 18.41C15.5284 18.2626 15.7928 18.2626 15.994 18.41L16.937 19.14C17.3452 19.4591 17.9488 19.4591 18.357 19.14L18.777 18.72C19.0961 18.3118 19.0961 17.7082 18.777 17.3L18.047 16.357C17.8996 16.1558 17.8996 15.8914 18.047 15.69C18.387 15.25 18.677 14.77 18.897 14.25C18.9868 14.0171 19.1973 13.84 19.455 13.84H20.637C21.1674 13.84 21.617 13.3904 21.617 12.86V11.14C21.617 10.6096 21.1674 10.16 20.637 10.16H19.455C19.1973 10.16 18.9868 9.98292 18.897 9.75C18.677 9.23 18.387 8.75 18.047 8.31C17.8996 8.10858 17.8996 7.84419 18.047 7.64277L18.777 6.7C19.0961 6.29178 19.0961 5.68822 18.777 5.28L18.357 4.86C17.9488 4.54086 17.3452 4.54086 16.937 4.86L15.994 5.59C15.7926 5.73743 15.5282 5.73743 15.327 5.59C14.887 5.25 14.407 4.96 13.887 4.74C13.6541 4.65018 13.477 4.43966 13.477 4.182V3C13.477 2.46957 13.0274 2.02 12.497 2H12.22Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span>Settings</span>
            </button>

          </Link>
          {/* Divider */}
          <div className="profile-popup-menu-divider"></div>

          <button
            className="profile-popup-menu-item logout-item"
            onClick={() => {
              onLogout?.();
              onClose();
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="profile-popup-menu-icon">
              <path
                d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polyline points="16,17 21,12 16,7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="21" y1="12" x2="9" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePopup;