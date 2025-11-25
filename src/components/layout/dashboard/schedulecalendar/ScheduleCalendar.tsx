"use client";
import React, { useState } from "react";
import "./style.css";

interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  subtitle: string;
  color: string;
  date: string;
}

interface EventFormData {
  title: string;
  subtitle: string;
  date: string;
  time: string;
  color: string;
}

const ScheduleCalendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showAddEventPopup, setShowAddEventPopup] = useState(false);
  const [events, setEvents] = useState<ScheduleItem[]>([
    {
      id: "1",
      time: "09:30",
      title: "UI/UX Designer",
      subtitle: "Practical Task Review",
      color: "colorBlue",
      date: "2024-07-06",
    },
    {
      id: "2",
      time: "12:00",
      title: "Magento Developer",
      subtitle: "Resume Review",
      color: "colorCyan",
      date: "2024-07-06",
    },
    {
      id: "3",
      time: "01:30",
      title: "Sales Manager",
      subtitle: "Final HR Round",
      color: "colorPurple",
      date: "2024-07-06",
    },
    {
      id: "4",
      time: "09:30",
      title: "Front end Developer",
      subtitle: "Practical Task Review",
      color: "colorCyan",
      date: "2024-07-07",
    },
    {
      id: "5",
      time: "11:00",
      title: "React JS",
      subtitle: "TL Meeting",
      color: "colorGreen",
      date: "2024-07-07",
    },
  ]);

  const [eventForm, setEventForm] = useState<EventFormData>({
    title: "",
    subtitle: "",
    date: "",
    time: "",
    color: "colorBlue",
  });

  const navigateMonth = (direction: "prev" | "next") => {
    const newDate = new Date(currentDate);
    if (direction === "prev") {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };

  const renderCalendarDays = () => {
    const days = [];
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const today = new Date();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    // Add empty cells for days before month starts
    for (let i = 0; i < startingDay; i++) {
      days.push(<div key={`empty-${i}`}></div>);
    }

    // Add days of month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateObj = new Date(year, month, day);
      const isSelected = selectedDate.toDateString() === dateObj.toDateString();
      const isToday = today.toDateString() === dateObj.toDateString();
      const hasSchedule = events.some(
        (item) => new Date(item.date).toDateString() === dateObj.toDateString()
      );

      days.push(
        <div
          key={day}
          className={`calendarDay ${isSelected ? "daySelected" : ""} ${
            isToday ? "dayToday" : ""
          } ${hasSchedule ? "hasSchedule" : ""}`}
          onClick={() => setSelectedDate(dateObj)}
        >
          {day}
        </div>
      );
    }

    return days;
  };

  const getScheduleForDate = (date: Date): ScheduleItem[] => {
    const dateString = date.toISOString().split("T")[0];
    return events.filter((item) => item.date === dateString);
  };

  const formatDate = (date: Date): string => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    };
    return date.toLocaleDateString("en-US", options);
  };

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const handleAddEvent = () => {
    const selectedDateString = selectedDate.toISOString().split("T")[0];
    setEventForm({
      ...eventForm,
      date: selectedDateString,
    });
    setShowAddEventPopup(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      eventForm.title &&
      eventForm.subtitle &&
      eventForm.date &&
      eventForm.time
    ) {
      const newEvent: ScheduleItem = {
        id: Date.now().toString(),
        title: eventForm.title,
        subtitle: eventForm.subtitle,
        date: eventForm.date,
        time: eventForm.time,
        color: eventForm.color,
      };

      setEvents([...events, newEvent]);
      setEventForm({
        title: "",
        subtitle: "",
        date: "",
        time: "",
        color: "colorBlue",
      });
      setShowAddEventPopup(false);
    }
  };

  const handleDeleteEvent = (eventId: string) => {
    setEvents(events.filter((event) => event.id !== eventId));
  };

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setEventForm({
      ...eventForm,
      [e.target.name]: e.target.value,
    });
  };

  const AddEventPopup: React.FC = () => (
    <div className="popupOverlay" onClick={() => setShowAddEventPopup(false)}>
      <div
        className="popupContent addEventPopup"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="popupHeader">
          <h2>Add New Event</h2>
          <button
            className="closeButton"
            onClick={() => setShowAddEventPopup(false)}
          >
            ×
          </button>
        </div>
        <form onSubmit={handleFormSubmit} className="eventForm">
          <div className="formGroup">
            <label htmlFor="title">Event Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={eventForm.title}
              onChange={handleFormChange}
              placeholder="Enter event title"
              required
            />
          </div>
          <div className="formGroup">
            <label htmlFor="subtitle">Event Description</label>
            <input
              type="text"
              id="subtitle"
              name="subtitle"
              value={eventForm.subtitle}
              onChange={handleFormChange}
              placeholder="Enter event description"
              required
            />
          </div>
          <div className="formGroup">
            <label htmlFor="date">Event Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={eventForm.date}
              onChange={handleFormChange}
              required
            />
          </div>
          <div className="formGroup">
            <label htmlFor="time">Event Time</label>
            <input
              type="time"
              id="time"
              name="time"
              value={eventForm.time}
              onChange={handleFormChange}
              required
            />
          </div>
          <div className="formGroup">
            <label htmlFor="color">Event Color</label>
            <select
              id="color"
              name="color"
              value={eventForm.color}
              onChange={handleFormChange}
            >
              <option value="colorBlue">Blue</option>
              <option value="colorCyan">Cyan</option>
              <option value="colorPurple">Purple</option>
              <option value="colorGreen">Green</option>
            </select>
          </div>
          <div className="formButtons">
            <button
              type="button"
              className="cancelButton"
              onClick={() => setShowAddEventPopup(false)}
            >
              Cancel
            </button>
            <button type="submit" className="submitButton">
              Add Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <div className="scheduleCard">
      <div className="scheduleHeader">
        <h2 className="scheduleTitle">My Schedule</h2>
        <button className="addEventButton" onClick={handleAddEvent}>
          + Add Event
        </button>
      </div>

      {/* Calendar */}
      <div className="calendarHeader">
        <div className="calendarNav">
          <button
            className="navButton"
            onClick={() => navigateMonth("prev")}
          >
            ‹
          </button>
          <span className="calendarMonth">
            {monthNames[currentDate.getMonth()]},{" "}
            {currentDate.getFullYear()}
          </span>
          <button
            className="navButton"
            onClick={() => navigateMonth("next")}
          >
            ›
          </button>
        </div>
      </div>

      <div className="calendarGrid">
        <div className="dayHeader">Su</div>
        <div className="dayHeader">Mo</div>
        <div className="dayHeader">Tu</div>
        <div className="dayHeader">We</div>
        <div className="dayHeader">Th</div>
        <div className="dayHeader">Fr</div>
        <div className="dayHeader">Sa</div>
        {renderCalendarDays()}
      </div>

      {/* Schedule Events */}
      {getScheduleForDate(selectedDate).length > 0 && (
        <div className="scheduleSection">
          <div className="scheduleDateHeader">
            <span className="scheduleDate">{formatDate(selectedDate)}</span>
            <button className="moreButton">⋮</button>
          </div>

          {getScheduleForDate(selectedDate).map((item, index) => (
            <div key={index} className="scheduleEvent">
              <div className="eventTime">{item.time}</div>
              <div className={`eventIndicator ${item.color}`} />
              <div className="eventContent">
                <div className="eventTitle">{item.title}</div>
                <div className="eventSubtitle">{item.subtitle}</div>
              </div>
              <button
                className="deleteEventButton"
                onClick={() => handleDeleteEvent(item.id)}
                title="Delete Event"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      {getScheduleForDate(selectedDate).length === 0 && (
        <div className="noSchedule">
          <p>No events scheduled for {formatDate(selectedDate)}</p>
          <button className="addEventButtonSmall" onClick={handleAddEvent}>
            + Add Event
          </button>
        </div>
      )}

      {showAddEventPopup && <AddEventPopup />}
    </div>
  );
};

export default ScheduleCalendar;