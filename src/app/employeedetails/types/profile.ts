// types/profile.ts
export interface ProfileData {
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  dateOfBirth: string;
  maritalStatus: string;
  gender: string;
  nationality: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface MenuItem {
  name: string;
  icon: string;
  active: boolean;
  path?: string;
}

export interface TopMenuTab {
  label: string;
  icon: string;
  active: boolean;
  key: string;
}

// components/types.ts
export interface TopMenuProps {
  onMenuToggle: () => void;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export interface LeftSidebarProps {
  activeItem: string;
  onItemClick: (item: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export interface ProfileContentProps {
  data: ProfileData;
  isEditable?: boolean;
  onEdit?: () => void;
  onSave?: (data: ProfileData) => void;
}