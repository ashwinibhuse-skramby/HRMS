"use client";
import React, { useState } from "react";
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

const EmployeeTable: React.FC = () => {
  const [showAllEmployees, setShowAllEmployees] = useState(false);

  // Dynamic employee data
  const employees: Employee[] = [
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
  ];

  return (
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
                <td className="tableCell" data-label="Employee">
                  <div className="employeeInfo">
                    <img src={employee.avatar} alt={employee.name} className="employeeAvatar" />
                    <div>
                      <div className="employeeName">{employee.name}</div>
                      <div className="employeeDesignation">{employee.designation}</div>
                    </div>
                  </div>
                </td>
                <td className="tableCell" data-label="Type">{employee.type}</td>
                <td className="tableCell" data-label="Check-In">{employee.checkIn}</td>
                <td className="tableCell" data-label="Status">
                  <span className={`statusBadge ${employee.status === "On Time" ? "onTime" : "late"}`}>
                    {employee.status}
                  </span>
                </td>
                <td className="tableCell">
                  <span
                    className={`statusChip ${
                      employee.status === "On Time"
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
  );
};

export default EmployeeTable;