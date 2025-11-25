'use client';
import React, { useState, useEffect } from "react";
import "./style.css";

interface Employee {
  id: number;
  name: string;
  designation: string;
  type: string;
  checkIn: string;
  status: "On Time" | "Late";
  avatar: string;
}

interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  subtitle: string;
  color: string;
  date: string;
}

interface AttendanceData {
  day: string;
  percentage: number;
  color: string;
  date: string;
}

interface YearlyAttendance {
  month: string;
  percentage: number;
  employees: number;
}

interface EventFormData {
  title: string;
  subtitle: string;
  date: string;
  time: string;
  color: string;
}

const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showYearlyPopup, setShowYearlyPopup] = useState(false);
  const [showAddEventPopup, setShowAddEventPopup] = useState(false);
  const [attendanceFilter, setAttendanceFilter] = useState("Today");
  const [showAllEmployees, setShowAllEmployees] = useState(false);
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

  // Dynamic employee data
  const [employees] = useState<Employee[]>([
    {
      id: 1,
      name: "Leasie Watson",
      designation: "Team Lead - Design",
      type: "Office",
      checkIn: "09:27 AM",
      status: "On Time",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face",
    },
    {
      id: 2,
      name: "Darlene Robertson",
      designation: "Web Designer",
      type: "Office",
      checkIn: "10:15 AM",
      status: "Late",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face",
    },
    {
      id: 3,
      name: "Jacob Jones",
      designation: "Medical Assistant",
      type: "Remote",
      checkIn: "10:24 AM",
      status: "Late",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face",
    },
    {
      id: 4,
      name: "Kathryn Murphy",
      designation: "Marketing Coordinator",
      type: "Office",
      checkIn: "09:10 AM",
      status: "On Time",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face",
    },
    {
      id: 5,
      name: "Leslie Alexander",
      designation: "Data Analyst",
      type: "Office",
      checkIn: "09:15 AM",
      status: "On Time",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=32&h=32&fit=crop&crop=face",
    },
    {
      id: 6,
      name: "Ronald Richards",
      designation: "Python Developer",
      type: "Remote",
      checkIn: "09:29 AM",
      status: "On Time",
      avatar:
        "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=32&h=32&fit=crop&crop=face",
    },
    {
      id: 7,
      name: "Jenny Wilson",
      designation: "React JS Developer",
      type: "Remote",
      checkIn: "11:50 AM",
      status: "Late",
      avatar:
        "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=32&h=32&fit=crop&crop=face",
    },
    {
      id: 8,
      name: "Ronald Richards",
      designation: "Python Developer",
      type: "Remote",
      checkIn: "09:29 AM",
      status: "On Time",
      avatar:
        "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=32&h=32&fit=crop&crop=face",
    },
    {
      id: 9,
      name: "Jenny Wilson",
      designation: "React JS Developer",
      type: "Remote",
      checkIn: "11:50 AM",
      status: "Late",
      avatar:
        "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=32&h=32&fit=crop&crop=face",
    },
    {
      id: 10,
      name: "Ronald Richards",
      designation: "Python Developer",
      type: "Remote",
      checkIn: "09:29 AM",
      status: "On Time",
      avatar:
        "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=32&h=32&fit=crop&crop=face",
    },
    {
      id: 11,
      name: "Jenny Wilson",
      designation: "React JS Developer",
      type: "Remote",
      checkIn: "11:50 AM",
      status: "Late",
      avatar:
        "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=32&h=32&fit=crop&crop=face",
    },
  ]);

  // Yearly attendance data
  const yearlyAttendanceData: YearlyAttendance[] = [
    { month: "Jan", percentage: 85, employees: 520 },
    { month: "Feb", percentage: 78, employees: 535 },
    { month: "Mar", percentage: 92, employees: 545 },
    { month: "Apr", percentage: 88, employees: 550 },
    { month: "May", percentage: 91, employees: 555 },
    { month: "Jun", percentage: 86, employees: 558 },
    { month: "Jul", percentage: 89, employees: 560 },
    { month: "Aug", percentage: 94, employees: 562 },
    { month: "Sep", percentage: 87, employees: 565 },
    { month: "Oct", percentage: 90, employees: 568 },
    { month: "Nov", percentage: 93, employees: 570 },
    { month: "Dec", percentage: 88, employees: 572 },
  ];

  // Dynamic attendance data based on filter
  const getAttendanceData = (): AttendanceData[] => {
    const baseData = [
      { day: "Mon", percentage: 45, color: "barOrange", date: "2024-01-01" },
      { day: "Tue", percentage: 90, color: "barRed", date: "2024-01-02" },
      { day: "Wed", percentage: 85, color: "barOrange", date: "2024-01-03" },
      { day: "Thu", percentage: 95, color: "barRed", date: "2024-01-04" },
      { day: "Fri", percentage: 75, color: "barOrange", date: "2024-01-05" },
      { day: "Sat", percentage: 80, color: "barBlue", date: "2024-01-06" },
      { day: "Sun", percentage: 70, color: "barRed", date: "2024-01-07" },
    ];

    if (attendanceFilter === "This Week") {
      return baseData.map((item) => ({
        ...item,
        percentage: Math.floor(Math.random() * 40) + 60,
      }));
    } else if (attendanceFilter === "This Month") {
      return baseData.map((item) => ({
        ...item,
        percentage: Math.floor(Math.random() * 30) + 70,
      }));
    }
    return baseData;
  };

  const StatCard: React.FC<{
    icon: string;
    title: string;
    value: string;
    change: string;
    trend: "up" | "down";
    updated: string;
    onClick?: () => void;
  }> = ({ icon, title, value, change, trend, updated, onClick }) => (
    <div
      className="statCard"
      onClick={onClick}
      style={{ cursor: onClick ? "pointer" : "default" }}
    >
      <div className="statCardHeader">
        <div className="statCardLeft">
          <span className="statIcon">{icon}</span>
          <span className="statTitle">{title}</span>
        </div>
        <span
          className={`trendIcon ${trend === "up" ? "trendUp" : "trendDown"}`}
        >
          {trend === "up" ? "↗" : "↘"}
        </span>
      </div>
      <div className="statValue">{value}</div>
      <div className="statFooter">
        <span
          className={`statBadge ${trend === "up" ? "statBadgeUp" : "statBadgeDown"
            }`}
        >
          {change}
        </span>
        <span className="statUpdate">{updated}</span>
      </div>
    </div>
  );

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
          className={`calendarDay ${isSelected ? "daySelected" : ""} ${isToday ? "dayToday" : ""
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

  const YearlyPopup: React.FC = () => (
    <div className="popupOverlay" onClick={() => setShowYearlyPopup(false)}>
      <div className="popupContent" onClick={(e) => e.stopPropagation()}>
        <div className="popupHeader">
          <h2>Yearly Attendance Overview</h2>
          <button
            className="closeButton"
            onClick={() => setShowYearlyPopup(false)}
          >
            ×
          </button>
        </div>
        <div className="yearlyChart">
          {yearlyAttendanceData.map((item, index) => (
            <div key={index} className="yearlyBar">
              <div className="yearlyBarContainer">
                <div
                  className="yearlyBarFill"
                  style={{ height: `${item.percentage}%` }}
                />
              </div>
              <div className="yearlyLabel">
                <div>{item.month}</div>
                <div className="yearlyPercentage">{item.percentage}%</div>
                <div className="yearlyEmployees">{item.employees} emp</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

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

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading dashboard data...</p>
      </div>
    );
  }

  const attendanceData = getAttendanceData();

  return (
    <div className="dashboard">
      {/* Stats Cards */}
      <div className="statsGrid">
        <StatCard
          icon="👥"
          title="Total Employee"
          value="560"
          change="+3%"
          trend="up"
          updated="Update July 16, 2025"
          onClick={() => setShowYearlyPopup(true)}
        />
        <StatCard
          icon="📋"
          title="Total Applicant"
          value="1050"
          change="+5%"
          trend="up"
          updated="Update July 16, 2025"
        />
        <StatCard
          icon="📅"
          title="Today Attendance"
          value="470"
          change="+3%"
          trend="down"
          updated="Update July 16, 2025"
        />
        <StatCard
          icon="💼"
          title="Total Projects"
          value="250"
          change="+10%"
          trend="up"
          updated="Update July 16, 2025"
        />
      </div>

      <div className="mainContent">
        <div>
          {/* Attendance Chart */}
          <div className="chartCard">
            <div className="chartHeader">
              <h2 className="chartTitle">Attendance Overview</h2>
              <select
                className="chartSelect"
                value={attendanceFilter}
                onChange={(e) => setAttendanceFilter(e.target.value)}
              >
                <option>Today</option>
                <option>This Week</option>
                <option>This Month</option>
              </select>
            </div>

            <div className="chartContainer">
              <div className="chartBars">
                {attendanceData.map((item, index) => (
                  <div key={index} className="chartBar">
                    <div className="barContainer">
                      <div
                        className={`bar ${item.color}`}
                        style={{ height: `${item.percentage}%` }}
                      />
                    </div>
                    <div className="dayLabel">{item.day}</div>
                  </div>
                ))}
              </div>
              <div className="chartScale">
                <span>0</span>
                <span>20%</span>
                <span>40%</span>
                <span>60%</span>
                <span>80%</span>
                <span>100%</span>
              </div>
            </div>
          </div>

          {/* Employee Table */}
          <div className="tableCard">
            <div className="tableHeader">
              <h2 className="tableTitle">Attendance Overview</h2>
              <button
                className="viewAllLink"
                onClick={() => setShowAllEmployees(!showAllEmployees)}
              >
                {showAllEmployees ? "Show Less" : "View All"}
              </button>
            </div>

            <div className="table-responsive-sm">
              <table className="employeeTable">
                <thead>
                  <tr className="tableHeaderRow">
                    <th>Employee Name</th>
                    <th>Designation</th>
                    <th>Type</th>
                    <th>Check In Time</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {(showAllEmployees ? employees : employees.slice(0, 7)).map(
                    (employee) => (
                      <tr key={employee.id} className="tableRow">
                        <td className="tableCell">
                          <div className="employeeInfo">
                            <img
                              src={employee.avatar}
                              alt={employee.name}
                              className="employeeAvatar"
                            />
                            <span className="employeeName">{employee.name}</span>
                          </div>
                        </td>
                        <td className="tableCell">
                          <span className="employeeText">
                            {employee.designation}
                          </span>
                        </td>
                        <td className="tableCell">
                          <span className="employeeText">{employee.type}</span>
                        </td>
                        <td className="tableCell">
                          <span className="employeeText">{employee.checkIn}</span>
                        </td>
                        <td className="tableCell">
                          <span
                            className={`statusChip ${employee.status === "On Time"
                              ? "statusOnTime"
                              : "statusLate"
                              }`}
                          >
                            {employee.status}
                          </span>
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Schedule Card */}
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
        </div>
      </div>

      {showYearlyPopup && <YearlyPopup />}
      {showAddEventPopup && <AddEventPopup />}
    </div>
  );
};

export default Dashboard;
