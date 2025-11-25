'use client';

import React, { useState, useRef, useEffect } from 'react';
import './style.css';
import SearchBar from '@/components/ui/coustum-search-bar/SearchBar';

interface Holiday {
  id: number;
  date: string;
  day: string;
  name: string;
}

const HolidayManager: React.FC = () => {
  const [holidays, setHolidays] = useState<Holiday[]>([
    { id: 1, date: 'January 01, 2025', day: 'Tuesday', name: 'New Year' },
    { id: 2, date: 'January 07, 2025', day: 'Saturday', name: 'International Programmers Day' },
    { id: 3, date: 'February 04, 2025', day: 'Saturday', name: 'World Cancer Day' },
    { id: 4, date: 'April 01, 2025', day: 'Saturday', name: 'April Fool Day' },
    { id: 5, date: 'May 01, 2025', day: 'Monday', name: 'International Programmers Day' },
    { id: 6, date: 'May 22, 2025', day: 'Tuesday', name: 'International Day for Biological Diversity' },
    { id: 7, date: 'June 05, 2025', day: 'Monday', name: 'International Day for Biological Diversity' },
    { id: 8, date: 'August 07, 2025', day: 'Monday', name: 'International Friendship Day' },
    { id: 9, date: 'September 15, 2025', day: 'Friday', name: 'International Day of Democracy' },
    { id: 10, date: 'November 14, 2025', day: 'Tuesday', name: 'World Diabetes Day' },
    { id: 11, date: 'December 25, 2025', day: 'Monday', name: 'Merry Christmas' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newHoliday, setNewHoliday] = useState({
    name: '',
    date: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  
  const searchInputRef = useRef<HTMLInputElement>(null);

  const getDayFromDate = (dateString: string): string => {
    const date = new Date(dateString);
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[date.getDay()];
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const months = ['January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'];
    
    return `${months[date.getMonth()]} ${String(date.getDate()).padStart(2, '0')}, ${date.getFullYear()}`;
  };

  const parseDate = (dateString: string): Date => {
    // Convert "January 01, 2025" format to Date object
    const parts = dateString.split(' ');
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'];
    const monthIndex = monthNames.indexOf(parts[0]);
    const day = parseInt(parts[1].replace(',', ''));
    const year = parseInt(parts[2]);
    return new Date(year, monthIndex, day);
  };

  const isUpcoming = (dateString: string): boolean => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const holidayDate = parseDate(dateString);
    return holidayDate >= today;
  };

  const handleAddHoliday = () => {
    if (newHoliday.name && newHoliday.date) {
      const formattedDate = formatDate(newHoliday.date);
      const day = getDayFromDate(newHoliday.date);
      
      const holiday: Holiday = {
        id: holidays.length + 1,
        date: formattedDate,
        day: day,
        name: newHoliday.name
      };

      setHolidays([...holidays, holiday]);
      setNewHoliday({ name: '', date: '' });
      setIsModalOpen(false);
    }
  };

  const handleCancel = () => {
    setNewHoliday({ name: '', date: '' });
    setIsModalOpen(false);
  };

  const handleSearchInputClick = () => {
    if (searchInputRef.current) {
      searchInputRef.current.blur();
    }
  };

  // Filter holidays based on search term and active tab
  const filteredHolidays = holidays.filter(holiday => {
    const matchesSearch = holiday.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         holiday.date.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         holiday.day.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTab = activeTab === 'upcoming' ? isUpcoming(holiday.date) : !isUpcoming(holiday.date);
    
    return matchesSearch && matchesTab;
  });

  // Sort holidays by date
  const sortedHolidays = filteredHolidays.sort((a, b) => {
    const dateA = parseDate(a.date);
    const dateB = parseDate(b.date);
    return activeTab === 'upcoming' ? dateA.getTime() - dateB.getTime() : dateB.getTime() - dateA.getTime();
  });

  return (
    <div className="holiday-manager">
      <div className="header">
        {/* <div className="search-container">
          <input 
            ref={searchInputRef}
            type="text" 
            placeholder="Search..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onClick={handleSearchInputClick}
          />
        </div> */}
        <SearchBar
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
         
        />
        <button 
          className="add-holiday-btn"
          onClick={() => setIsModalOpen(true)}
        >
          + Add New Holiday
        </button>
      </div>

      <div className="table-container">
        <table className="holiday-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Day</th>
              <th>Holiday Name</th>
            </tr>
          </thead>
          <tbody>
            {sortedHolidays.length > 0 ? (
              sortedHolidays.map((holiday) => (
                <tr key={holiday.id}>
                  <td>{holiday.date}</td>
                  <td>{holiday.day}</td>
                  <td>{holiday.name}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} style={{ textAlign: 'center', padding: '40px 20px', color: '#6b7280' }}>
                  {searchTerm ? 'No holidays found matching your search.' : `No ${activeTab} holidays.`}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'upcoming' ? 'active' : ''}`}
            onClick={() => setActiveTab('upcoming')}
          >
            Upcoming
          </button>
          <button 
            className={`tab ${activeTab === 'past' ? 'active' : ''}`}
            onClick={() => setActiveTab('past')}
          >
            Past Holidays
          </button>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCancel}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Add New Holiday</h2>
            
            <div className="form-group">
              <label>Holiday Name</label>
              <input
                type="text"
                placeholder="Holiday Name"
                value={newHoliday.name}
                onChange={(e) => setNewHoliday({ ...newHoliday, name: e.target.value })}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>Select Date</label>
              <input
                type="date"
                value={newHoliday.date}
                onChange={(e) => setNewHoliday({ ...newHoliday, date: e.target.value })}
                className="form-input date-input"
              />
            </div>

            <div className="modal-actions">
              <button 
                className="cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
              <button 
                className="add-btn"
                onClick={handleAddHoliday}
                disabled={!newHoliday.name || !newHoliday.date}
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HolidayManager;