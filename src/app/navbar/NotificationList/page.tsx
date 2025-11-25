
"use client";
import React, { useState } from 'react';
import './style.css';

interface NotificationItem {
  id: string;
  type: 'leave' | 'checkin' | 'application' | 'feedback' | 'password';
  title: string;
  subtitle: string;
  time: string;
  avatar?: string;
  icon?: string;
}

const NotificationFeed: React.FC = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: '1',
      type: 'leave',
      title: 'Leave Request',
      subtitle: '@Robert Fox has applied for leave',
      time: 'Just Now',
      // avatar: '/api/placeholder/40/40'
    },
    {
      id: '2',
      type: 'checkin',
      title: 'Check In Issue',
      subtitle: '@Alexa shared a message regarding check in issue',
      time: '11:16 AM'
    },
    {
      id: '3',
      type: 'application',
      title: 'Applied job for "Sales Manager" Position',
      subtitle: '@Shane Watson has applied for job',
      time: '09:00 AM'
    },
    {
      id: '4',
      type: 'feedback',
      title: 'Robert Fox has share his feedback',
      subtitle: '"It was an amazing experience with your organisation"',
      time: 'Yesterday',
      // avatar: '/api/placeholder/40/40'
    },
    {
      id: '5',
      type: 'password',
      title: 'Password Update successfully',
      subtitle: 'Your password has been updated successfully',
      time: 'Yesterday'
    }
  ]);

  const [deletingIds, setDeletingIds] = useState<Set<string>>(new Set());

  const handleDelete = (id: string) => {
    setDeletingIds(prev => new Set(prev).add(id));
    
    setTimeout(() => {
      setNotifications(prev => prev.filter(notification => notification.id !== id));
      setDeletingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }, 300);
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'leave':
        return '👤';
      case 'checkin':
        return '📋';
      case 'application':
        return '👤';
      case 'feedback':
        return '👤';
      case 'password':
        return '🔒';
      default:
        return '📄';
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'leave':
        return '#8B5CF6';
      case 'checkin':
        return '#10B981';
      case 'application':
        return '#6366F1';
      case 'feedback':
        return '#F59E0B';
      case 'password':
        return '#8B5CF6';
      default:
        return '#6B7280';
    }
  };

  return (
    <div className="notification-feed">
      <div className="notification-container">
        {notifications.map((notification) => (
          <div 
            key={notification.id} 
            className={`notification-item ${deletingIds.has(notification.id) ? 'deleting' : ''}`}
          >
            <div className="notification-avatar">
              {notification.avatar ? (
                <img src={notification.avatar} alt="User Avatar" className="avatar-image" />
              ) : (
                <div 
                  className="avatar-icon"
                  style={{ backgroundColor: getNotificationColor(notification.type) }}
                >
                  {getNotificationIcon(notification.type)}
                </div>
              )}
            </div>
            
            <div className="notification-content">
              <div className="notification-header">
                <h3 className="notification-title">{notification.title}</h3>
                <span className="notification-time">{notification.time}</span>
              </div>
              <p className="notification-subtitle">{notification.subtitle}</p>
            </div>

            <button 
              className="delete-btn"
              onClick={() => handleDelete(notification.id)}
              aria-label="Delete notification"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationFeed;