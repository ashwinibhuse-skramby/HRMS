"use client";
import React, { useState } from "react";
import "./style.css";

interface AttendanceData {
  day: string;
  percentage: number;
  color: string;
  date: string;
}

const AttendanceChart: React.FC = () => {
  const [attendanceFilter, setAttendanceFilter] = useState("Today");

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

  return (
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
          {getAttendanceData().map((item, index) => (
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
  );
};

export default AttendanceChart;