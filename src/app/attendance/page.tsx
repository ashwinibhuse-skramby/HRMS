'use client';
import { useState } from 'react';
import { MagnifyingGlassIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import styles from './AttendanceTable.module.css';
import SearchBar from '@/components/ui/coustum-search-bar/SearchBar';

interface Employee {
  id: string;
  name: string;
  designation: string;
  type: 'Full Time' | 'Part Time' | 'Contract';
  checkInTime: string;
  status: 'Present' | 'Absent' | 'Late' | 'On Leave';
  avatar?: string;
}

interface PaginationState {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
}

export default function AttendanceTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const [pagination, setPagination] = useState<PaginationState>({
    currentPage: 1,
    itemsPerPage: 10,
    totalItems: 0
  });

  // Sample data - replace with your API data
  const [employees] = useState<Employee[]>([
    {
      id: '1',
      name: 'John Smith',
      designation: 'Frontend Developer',
      type: 'Full Time',
      checkInTime: '09:15 AM',
      status: 'Present'
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      designation: 'UI/UX Designer',
      type: 'Full Time',
      checkInTime: '09:00 AM',
      status: 'Present'
    },
    {
      id: '3',
      name: 'Michael Chen',
      designation: 'Backend Developer',
      type: 'Full Time',
      checkInTime: '10:30 AM',
      status: 'Late'
    },
    {
      id: '4',
      name: 'Emily Davis',
      designation: 'Project Manager',
      type: 'Full Time',
      checkInTime: '--',
      status: 'On Leave'
    },
    {
      id: '5',
      name: 'Robert Wilson',
      designation: 'DevOps Engineer',
      type: 'Contract',
      checkInTime: '08:45 AM',
      status: 'Present'
    },
    {
      id: '6',
      name: 'Lisa Anderson',
      designation: 'QA Tester',
      type: 'Part Time',
      checkInTime: '--',
      status: 'Absent'
    },
    {
      id: '7',
      name: 'David Brown',
      designation: 'Senior Developer',
      type: 'Full Time',
      checkInTime: '09:20 AM',
      status: 'Present'
    },
    {
      id: '8',
      name: 'Jessica Taylor',
      designation: 'Marketing Manager',
      type: 'Full Time',
      checkInTime: '09:05 AM',
      status: 'Present'
    },
    {
      id: '9',
      name: 'Andrew Miller',
      designation: 'Sales Executive',
      type: 'Full Time',
      checkInTime: '11:00 AM',
      status: 'Late'
    },
    {
      id: '10',
      name: 'Maria Garcia',
      designation: 'HR Manager',
      type: 'Full Time',
      checkInTime: '08:55 AM',
      status: 'Present'
    }
  ]);

  // Filter employees based on search term
  const filteredEmployees = employees.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.designation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const totalPages = Math.ceil(filteredEmployees.length / pagination.itemsPerPage);
  const startIndex = (pagination.currentPage - 1) * pagination.itemsPerPage;
  const endIndex = startIndex + pagination.itemsPerPage;
  const currentEmployees = filteredEmployees.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setPagination(prev => ({ ...prev, currentPage: page }));
  };

  const handleItemsPerPageChange = (itemsPerPage: number) => {
    setPagination(prev => ({ 
      ...prev, 
      itemsPerPage, 
      currentPage: 1 
    }));
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Present':
        return styles.statusPresent;
      case 'Absent':
        return styles.statusAbsent;
      case 'Late':
        return styles.statusLate;
      case 'On Leave':
        return styles.statusLeave;
      default:
        return styles.statusPresent;
    }
  };

  const getTypeStyle = (type: string) => {
    switch (type) {
      case 'Full Time':
        return styles.typeFullTime;
      case 'Part Time':
        return styles.typePartTime;
      case 'Contract':
        return styles.typeContract;
      default:
        return styles.typeFullTime;
    }
  };

  const generatePageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (pagination.currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      } else if (pagination.currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = pagination.currentPage - 1; i <= pagination.currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  return (
    <div className={styles.employeePage}>
      {/* Header */}
      <div className={styles.employeeHeader}>
        {/* <div className={styles.searchWrapper}>
          <MagnifyingGlassIcon className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search employees..."
            className={styles.searchInput}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div> */}
        <SearchBar
          placeholder="Search employees..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}/>
        
          <div className={styles.headerStats}>
            <div className={styles.statItem}>
              <div className={styles.statCircle}>
                <span className={styles.statNumber}>{employees.filter(e => e.status === 'Present').length}</span>
              </div>
              <span className={styles.statLabel}>Present Today</span>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statCircle}>
                <span className={styles.statNumber}>{employees.filter(e => e.status === 'Absent').length}</span>
              </div>
              <span className={styles.statLabel}>Absent</span>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statCircle}>
                <span className={styles.statNumber}>{employees.filter(e => e.status === 'Late').length}</span>
              </div>
              <span className={styles.statLabel}>Late</span>
            </div>
          </div>
      </div>

      {/* Table */}
      <div className={styles.employeeTableWrapper}>
        <div className={styles.tableHeader}>
          <h3 className={styles.tableTitle}>Employee Attendance</h3>
          <div className={styles.tableActions}>
            <span className={styles.totalRecords}>
              {filteredEmployees.length} employees found
            </span>
          </div>
        </div>
        
        <div className={styles.tableContainer}>
          <table className={styles.employeeTable}>
            <thead>
              <tr>
                <th>Employee Name</th>
                <th>Designation</th>
                <th>Type</th>
                <th>Check in time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {currentEmployees.length > 0 ? (
                currentEmployees.map((employee) => (
                  <tr key={employee.id}>
                    <td>
                      <div className={styles.employeeInfo}>
                        <div className={styles.employeeAvatar}>
                          {employee.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className={styles.employeeName}>
                          {employee.name}
                        </div>
                      </div>
                    </td>
                    <td className={styles.designation}>{employee.designation}</td>
                    <td>
                      <span className={`${styles.typeTag} ${getTypeStyle(employee.type)}`}>
                        {employee.type}
                      </span>
                    </td>
                    <td className={styles.checkInTime}>{employee.checkInTime}</td>
                    <td>
                      <span className={`${styles.statusTag} ${getStatusStyle(employee.status)}`}>
                        {employee.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className={styles.noData}>
                    No employees found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {filteredEmployees.length > 0 && (
        <div className={styles.paginationWrapper}>
          <div className={styles.showingInfo}>
            <label className={styles.itemsPerPageLabel}>
              Show
              <select 
                value={pagination.itemsPerPage}
                onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
                className={styles.itemsPerPageSelect}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
              entries
            </label>
            <span className={styles.recordsInfo}>
              Showing {startIndex + 1} to {Math.min(endIndex, filteredEmployees.length)} of {filteredEmployees.length} records
            </span>
          </div>
          
          <div className={styles.paginationButtons}>
            <button 
              onClick={() => handlePageChange(pagination.currentPage - 1)}
              disabled={pagination.currentPage === 1}
              className={styles.paginationBtn}
            >
              <ChevronLeftIcon className={styles.paginationIcon} />
              
            </button>
            
            {generatePageNumbers().map((page, index) => (
              <button
                key={index}
                onClick={() => typeof page === 'number' ? handlePageChange(page) : null}
                className={`${styles.paginationBtn} ${
                  pagination.currentPage === page ? styles.active : ''
                } ${typeof page === 'string' ? styles.ellipsis : ''}`}
                disabled={typeof page === 'string'}
              >
                {page}
              </button>
            ))}
            
            <button 
              onClick={() => handlePageChange(pagination.currentPage + 1)}
              disabled={pagination.currentPage === totalPages}
              className={styles.paginationBtn}
            >
              
              <ChevronRightIcon className={styles.paginationIcon} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}