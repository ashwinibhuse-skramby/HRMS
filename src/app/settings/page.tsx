
"use client";
import React, { useState } from 'react';
import './style.css';

interface SettingItem {
  id: string;
  title: string;
  description: string;
  type: 'toggle' | 'dropdown';
  value?: boolean | string;
  options?: string[];
}

const Settings: React.FC = () => {
  const [settings, setSettings] = useState<SettingItem[]>([
    {
      id: 'appearance',
      title: 'Appearance',
      description: 'Customize how your theme looks on your device',
      type: 'dropdown',
      value: 'Light',
      options: ['Light', 'Dark', 'System']
    },
    {
      id: 'language',
      title: 'Language',
      description: 'Select your language',
      type: 'dropdown',
      value: 'English',
      options: ['English', 'Hindi', 'Spanish', 'French', 'German']
    },
    {
      id: 'twoFactor',
      title: 'Two-factor Authentication',
      description: 'Keep your account secure by enabling 2FA via mail',
      type: 'toggle',
      value: true
    },
    {
      id: 'mobilePush',
      title: 'Mobile Push Notifications',
      description: 'Receive push notification',
      type: 'toggle',
      value: true
    },
    {
      id: 'desktopNotification',
      title: 'Desktop Notification',
      description: 'Receive push notification in desktop',
      type: 'toggle',
      value: true
    },
    {
      id: 'emailNotifications',
      title: 'Email Notifications',
      description: 'Receive email notification',
      type: 'toggle',
      value: true
    }
  ]);

  const handleToggle = (id: string) => {
    setSettings(prevSettings =>
      prevSettings.map(setting =>
        setting.id === id && setting.type === 'toggle'
          ? { ...setting, value: !setting.value }
          : setting
      )
    );
  };

  const handleDropdownChange = (id: string, value: string) => {
    setSettings(prevSettings =>
      prevSettings.map(setting =>
        setting.id === id && setting.type === 'dropdown'
          ? { ...setting, value }
          : setting
      )
    );
  };

  return (
    <div className="settings-container">
      {settings.map((setting) => (
        <div key={setting.id} className="setting-item">
          <div className="setting-content">
            <h3 className="setting-title">{setting.title}</h3>
            <p className="setting-description">{setting.description}</p>
          </div>
          
          <div className="setting-control">
            {setting.type === 'toggle' ? (
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={setting.value as boolean}
                  onChange={() => handleToggle(setting.id)}
                />
                <span className="toggle-slider"></span>
              </label>
            ) : (
              <div className="dropdown-container">
                <select
                  className="dropdown-select"
                  value={setting.value as string}
                  onChange={(e) => handleDropdownChange(setting.id, e.target.value)}
                >
                  {setting.options?.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <div className="dropdown-arrow">
                  <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                    <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Settings;