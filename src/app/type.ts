import React from 'react';

export interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ fontSize: "small"; className: string }>;
  href: string;
  active?: boolean;
}

// Theme toggle component props
export interface ThemeToggleProps {
  currentTheme: 'light' | 'dark';
  onThemeChange: (theme: 'light' | 'dark') => void;
}

// Main sidebar component props
export interface SidebarProps {
  activeItem?: string;
  onItemClick?: (itemId: string) => void;
  theme?: 'light' | 'dark';
  onThemeChange?: (theme: 'light' | 'dark') => void;
}

// Theme types
export type Theme = 'light' | 'dark';

// Navigation item IDs (for type safety)
export type NavItemId = 
  | 'dashboard'
  | 'employees'
  | 'departments'
  | 'attendance'
  | 'payroll'
  | 'jobs'
  | 'candidates'
  | 'leaves'
  | 'holidays'
  | 'settings';