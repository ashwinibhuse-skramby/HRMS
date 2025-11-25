// components/EmployeeTable.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Employee, Department, getDepartmentData, employeesData } from '../types/employee';
import styles from './EmployeeTable.module.css';

interface EmployeeTableProps {
  data?: Employee[];
  department?: string;
  onBack?: () => void;
  onEdit?: (employee: Employee) => void;
  onDelete?: (employeeId: string) => void;
}

// Filter state interface - filter ke liye state structure
interface FilterState {
  department: string[];
  designation: string[];
  type: string[];
  status: string[];
}

// Filter options interface - dropdown options ke liye
interface FilterOptions {
  department: string[];
  designation: string[];
  type: string[];
  status: string[];
}

type FilterType = keyof FilterState;

const EmployeeTable: React.FC<EmployeeTableProps> = ({ 
  data, 
  department, 
  onBack, 
  onEdit, 
  onDelete 
}) => {
  // State variables - component ki saari states
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Filter states
  const [showFilter, setShowFilter] = useState<boolean>(false);
  const [filters, setFilters] = useState<FilterState>({
    department: [],
    designation: [],
    type: [],
    status: []
  });

  // Dynamic filter options - ye options data se generate honge
  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    department: [],
    designation: [],
    type: [],
    status: []
  });

  // API Functions - ye functions actual API calls ke liye use karenge

  // Employees fetch karne ke liye API call
  const fetchEmployees = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      
      // Actual API call - ye line uncomment karke real API use kar sakte hai
      // const response = await fetch('/api/employees');
      // if (!response.ok) {
      //   throw new Error('Failed to fetch employees');
      // }
      // const apiData = await response.json();
      
      // Demo ke liye sample data use kar rahe hai
      await new Promise(resolve => setTimeout(resolve, 500)); // Loading simulation
      
      let employeeData = data || employeesData;
      
      // Agar department specify hai to filter karo
      if (department && department !== 'All Departments') {
        employeeData = employeeData.filter(emp => emp.department === department);
      }
      
      setEmployees(employeeData);
      setFilteredEmployees(employeeData);
      
      // Generate dynamic filter options from data
      generateFilterOptions(employeeData);
      
    } catch (err) {
      setError('Failed to fetch employees. Please try again.');
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Employee delete karne ke liye API call
  const deleteEmployeeAPI = async (id: string): Promise<void> => {
    try {
      // Actual API call for delete
      // const response = await fetch(`/api/employees/${id}`, { 
      //   method: 'DELETE',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   }
      // });
      // if (!response.ok) {
      //   throw new Error('Failed to delete employee');
      // }
      
      // Demo - local state se remove kar rahe hai
      const updatedEmployees = employees.filter(emp => emp.id !== id);
      setEmployees(updatedEmployees);
      applyFiltersAndSearch(updatedEmployees);
      
    } catch (err) {
      setError('Failed to delete employee.');
      console.error('Delete Error:', err);
    }
  };

  // Dynamic filter options generate karne ka function
  const generateFilterOptions = (employeeData: Employee[]): void => {
    const departments = [...new Set(employeeData.map(emp => emp.department))];
    const designations = [...new Set(employeeData.map(emp => emp.designation))];
    const types = [...new Set(employeeData.map(emp => emp.type))];
    const statuses = [...new Set(employeeData.map(emp => emp.status))];

    setFilterOptions({
      department: departments,
      designation: designations,
      type: types,
      status: statuses
    });
  };

  // Component mount hone par data fetch karna
  useEffect(() => {
    fetchEmployees();
  }, [data, department]);

  // Search aur filter apply karne ka combined function
  const applyFiltersAndSearch = (employeeData: Employee[] = employees): void => {
    let filtered = [...employeeData];

    // Search filter apply karna
    if (searchTerm.trim()) {
      filtered = filtered.filter(emp =>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.department.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Department filter apply karna
    if (filters.department.length > 0) {
      filtered = filtered.filter(emp => filters.department.includes(emp.department));
    }

    // Designation filter apply karna
    if (filters.designation.length > 0) {
      filtered = filtered.filter(emp => filters.designation.includes(emp.designation));
    }

    // Type filter apply karna
    if (filters.type.length > 0) {
      filtered = filtered.filter(emp => filters.type.includes(emp.type));
    }

    // Status filter apply karna
    if (filters.status.length > 0) {
      filtered = filtered.filter(emp => filters.status.includes(emp.status));
    }

    setFilteredEmployees(filtered);
    setCurrentPage(1); // Filter ke baad first page par jaao
  };

  // Search aur filter changes par effect
  useEffect(() => {
    applyFiltersAndSearch();
  }, [searchTerm, filters, employees]);

  // Filter change handle karne ka function
  const handleFilterChange = (filterType: FilterType, value: string): void => {
    setFilters(prev => ({
      ...prev,
      [filterType]: prev[filterType].includes(value)
        ? prev[filterType].filter(item => item !== value)
        : [...prev[filterType], value]
    }));
  };

  // All filters clear karne ka function
  const clearFilters = (): void => {
    setFilters({
      department: [],
      designation: [],
      type: [],
      status: []
    });
    setSearchTerm('');
  };

  // Filter apply karne ka function
  const applyFilters = (): void => {
    setShowFilter(false);
    // Filters already applied through useEffect
  };

  // Filter toggle karna
  const toggleFilter = (): void => {
    setShowFilter(!showFilter);
  };

  // Filter close karna
  const closeFilter = (): void => {
    setShowFilter(false);
  };

  // Employee name se initials banane ke liye function
  const getInitials = (name: string): string => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  // Status ke hisab se CSS class return karna
  const getStatusClass = (status: string) => {
    switch (status.toLowerCase()) {
      case 'permanent':
        return styles.statusPermanent;
      case 'contract':
        return styles.statusContract;
      case 'temporary':
        return styles.statusTemporary;
      case 'active':
        return styles.statusPermanent;
      case 'inactive':
        return styles.statusContract;
      case 'on leave':
        return styles.statusTemporary;
      default:
        return styles.statusPermanent;
    }
  };

  // Edit button click handle karna
  const handleEdit = (employee: Employee) => {
    if (onEdit) {
      onEdit(employee);
    }
  };

  // Delete button click handle karna
  const handleDelete = (employeeId: string, employeeName: string) => {
    const confirmDelete = window.confirm(`Kya aap ${employeeName} ko delete karna chahte hain?`);
    if (confirmDelete) {
      if (onDelete) {
        onDelete(employeeId);
      } else {
        deleteEmployeeAPI(employeeId);
      }
    }
  };

  // Pagination ki calculations
  const totalRecords = filteredEmployees.length;
  const totalPages = Math.ceil(totalRecords / recordsPerPage);
  const startIndex = (currentPage - 1) * recordsPerPage;
  const endIndex = startIndex + recordsPerPage;
  const currentEmployees = filteredEmployees.slice(startIndex, endIndex);

  // Page change karne ke liye function
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Records per page change karne ke liye function
  const handleRecordsPerPageChange = (records: number) => {
    setRecordsPerPage(records);
    setCurrentPage(1);
  };

  // Active filters count karna
  const activeFiltersCount = filters.department.length + filters.designation.length + 
                            filters.type.length + filters.status.length;

  // Loading state
  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingContainer}>
          <div className={styles.spinner}></div>
          <p>Loading employees...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {/* Error message */}
      {error && (
        <div className={styles.errorAlert}>
          {error}
          <button onClick={fetchEmployees} className={styles.retryBtn}>
            Retry
          </button>
        </div>
      )}

      <div className={styles.header}>
        <div className={styles.searchBarContainer}>
          {/* Back button */}
          {department && onBack && (
            <button 
              onClick={onBack}
              className={styles.backBtn}
              title="Back to Departments"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          
          <div className={styles.searchBar}>
            <input
              type="text"
              placeholder="Search employees..."
              className={styles.searchInput}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className={styles.headerActions}>
          <button className={styles.addBtn}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 8v8M8 12h8"/>
            </svg>
            Add New Employee
          </button>
          
          <button 
            className={styles.filterBtn}
            onClick={toggleFilter}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46"/>
            </svg>
            Filter
            {activeFiltersCount > 0 && (
              <span className={styles.filterBadge}>
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Filter Popup */}
      {showFilter && (
        <div className={styles.filterOverlay}>
          <div className={styles.filterPopup}>
            <div className={styles.filterHeader}>
              <h5>Filter Employees</h5>
              <button 
                className={styles.closeBtn}
                onClick={closeFilter}
                type="button"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            <div className={styles.filterContent}>
              {/* Department Filter */}
              <div className={styles.filterSection}>
                <label className={styles.filterLabel}>Department ({filterOptions.department.length})</label>
                <div className={styles.filterOptions}>
                  {filterOptions.department.map((option: string) => (
                    <div key={option} className={styles.filterOption}>
                      <input
                        type="checkbox"
                        id={`dept-${option}`}
                        checked={filters.department.includes(option)}
                        onChange={() => handleFilterChange('department', option)}
                      />
                      <label htmlFor={`dept-${option}`}>{option}</label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Designation Filter */}
              <div className={styles.filterSection}>
                <label className={styles.filterLabel}>Designation ({filterOptions.designation.length})</label>
                <div className={styles.filterOptions}>
                  {filterOptions.designation.map((option: string) => (
                    <div key={option} className={styles.filterOption}>
                      <input
                        type="checkbox"
                        id={`desig-${option}`}
                        checked={filters.designation.includes(option)}
                        onChange={() => handleFilterChange('designation', option)}
                      />
                      <label htmlFor={`desig-${option}`}>{option}</label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Type Filter */}
              <div className={styles.filterSection}>
                <label className={styles.filterLabel}>Employment Type ({filterOptions.type.length})</label>
                <div className={styles.filterOptions}>
                  {filterOptions.type.map((option: string) => (
                    <div key={option} className={styles.filterOption}>
                      <input
                        type="checkbox"
                        id={`type-${option}`}
                        checked={filters.type.includes(option)}
                        onChange={() => handleFilterChange('type', option)}
                      />
                      <label htmlFor={`type-${option}`}>{option}</label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status Filter */}
              <div className={styles.filterSection}>
                <label className={styles.filterLabel}>Status ({filterOptions.status.length})</label>
                <div className={styles.filterOptions}>
                  {filterOptions.status.map((option: string) => (
                    <div key={option} className={styles.filterOption}>
                      <input
                        type="checkbox"
                        id={`status-${option}`}
                        checked={filters.status.includes(option)}
                        onChange={() => handleFilterChange('status', option)}
                      />
                      <label htmlFor={`status-${option}`}>{option}</label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.filterActions}>
              <button className={styles.clearBtn} onClick={clearFilters} type="button">
                Clear All
              </button>
              <button className={styles.applyBtn} onClick={applyFilters} type="button">
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Results Summary */}
      {(searchTerm || activeFiltersCount > 0) && (
        <div className={styles.resultsSummary}>
          <div className={styles.summaryAlert}>
            <span>
              Showing {filteredEmployees.length} of {employees.length} employees
              {searchTerm && ` for "${searchTerm}"`}
            </span>
            <button 
              className={styles.clearAllBtn} 
              onClick={clearFilters}
            >
              Clear All Filters
            </button>
          </div>
        </div>
      )}

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead className={styles.tableHeader}>
            <tr>
              <th>Employee ID</th>
              <th>Employee Name</th>
              <th>Designation</th>
              <th>Type</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody className={styles.tableBody}>
            {currentEmployees.length > 0 ? (
              currentEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>
                    <div className={styles.employeeInfo}>
                      <div className={styles.avatar}>
                        {getInitials(employee.name)}
                      </div>
                      <span>{employee.name}</span>
                    </div>
                  </td>
                  <td>{employee.designation}</td>
                  <td>
                    <span className={styles.typeBadge}>{employee.type}</span>
                  </td>
                  <td>
                    <span className={`${styles.statusBadge} ${getStatusClass(employee.status)}`}>
                      {employee.status}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      {/* View button */}
                      <button className={styles.actionBtn} title="View">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                          <circle cx="12" cy="12" r="3"/>
                        </svg>
                      </button>
                      
                      {/* Edit button */}
                      <button 
                        className={styles.actionBtn} 
                        title="Edit"
                        onClick={() => handleEdit(employee)}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                      </button>
                      
                      {/* Delete button */}
                      <button 
                        className={styles.actionBtn} 
                        title="Delete"
                        onClick={() => handleDelete(employee.id, employee.name)}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <polyline points="3,6 5,6 21,6"/>
                          <path d="M19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"/>
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className={styles.noData}>
                  <div className={styles.noDataMessage}>
                    <p>No employees found</p>
                    {(searchTerm || activeFiltersCount > 0) && (
                      <button 
                        className={styles.clearFiltersBtn}
                        onClick={clearFilters}
                      >
                        Clear Filters
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination */}
        {filteredEmployees.length > 0 && (
          <div className={styles.pagination}>
            <div className={styles.showingInfo}>
              <span>Showing</span>
              <select 
                className={styles.showingSelect}
                value={recordsPerPage}
                onChange={(e) => handleRecordsPerPageChange(Number(e.target.value))}
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
              <span>Showing {startIndex + 1} to {Math.min(endIndex, totalRecords)} of {totalRecords} records</span>
            </div>

            <div className={styles.paginationControls}>
              {/* Previous page button */}
              <button 
                className={styles.paginationBtn}
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polyline points="15,18 9,12 15,6"/>
                </svg>
              </button>

              {/* Page numbers */}
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNumber;
                if (totalPages <= 5) {
                  pageNumber = i + 1;
                } else if (currentPage <= 3) {
                  pageNumber = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNumber = totalPages - 4 + i;
                } else {
                  pageNumber = currentPage - 2 + i;
                }

                return (
                  <button
                    key={pageNumber}
                    className={`${styles.paginationBtn} ${currentPage === pageNumber ? styles.active : ''}`}
                    onClick={() => handlePageChange(pageNumber)}
                  >
                    {pageNumber}
                  </button>
                );
              })}

              {/* Next page button */}
              <button 
                className={styles.paginationBtn}
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polyline points="9,18 15,12 9,6"/>
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeTable;