// components/DepartmentView.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Employee, Department, getDepartmentData } from './types/employee';
import styles from './DepartmentView.module.css';
import EmployeeTable from './EmployeeTable/page';
import SearchBar from '@/components/ui/coustum-search-bar/SearchBar';

interface DepartmentViewProps {
  data?: Employee[];
  onViewAll?: (department: string) => void;
}

const DepartmentView: React.FC<DepartmentViewProps> = ({ data, onViewAll }) => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredDepartments, setFilteredDepartments] = useState<Department[]>([]);
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Simulate API call
    const fetchDepartments = async () => {
      try {
        const departmentData = getDepartmentData();
        setDepartments(departmentData);
        setFilteredDepartments(departmentData);
        setLoading(false); 
      } catch (error) {
        console.error('Error fetching department data:', error);
        setLoading(false); 
      }
    };

    fetchDepartments();
  }, [data]);

  useEffect(() => {
    if (searchTerm) {
      const filtered = departments.filter(dept =>
        dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dept.employees.some(emp => 
          emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          emp.designation.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
      setFilteredDepartments(filtered);
    } else {
      setFilteredDepartments(departments);
    }
  }, [searchTerm, departments]);

  const getInitials = (name: string): string => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const handleViewAll = (department: string) => {
    setSelectedDepartment(department);
    if (onViewAll) {
      onViewAll(department);
    }
  };

  const handleBack = () => {
    setSelectedDepartment(null);
  };

  if (loading) {
    return (
      <div className={styles['loading-container']}>
        <div className={styles.spinner}></div>
        <p>Loading dashboard data...</p>
      </div>
    );
  }

  if (selectedDepartment) {
    return (
      <EmployeeTable 
        department={selectedDepartment} 
        onBack={handleBack}
      />
    );
  }

  return (
    <div className={styles.container}>
      {/* <div className={styles.searchBar}>
        <input
          type="text"
          placeholder="Search"
          className={styles.searchInput}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div> */}
      <SearchBar
        placeholder="Search"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}/>

      <div className={styles.departmentsGrid}>
        {filteredDepartments.map((department, index) => (
          <div key={index} className={styles.departmentCard}>
            <div className={styles.departmentHeader}>
              <div>
                <h3 className={styles.departmentTitle}>{department.name}</h3>
                <p className={styles.memberCount}>{department.totalMembers} Members</p>
              </div>
              <button 
                className={styles.viewAllBtn}
                onClick={() => handleViewAll(department.name)}
              >
                View All
              </button>
            </div>

            <ul className={styles.employeesList}>
              {department.employees.map((employee) => (
                <li key={employee.id} className={styles.employeeItem}>
                  <div className={styles.employeeInfo}>
                    <div className={styles.avatar}>
                      {getInitials(employee.name)}
                    </div>
                    <div className={styles.employeeDetails}>
                      <h4>{employee.name}</h4>
                      <p>{employee.designation}</p>
                    </div>
                  </div>
                  <svg 
                    className={styles.chevronIcon} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M9 5l7 7-7 7" 
                    />
                  </svg>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {filteredDepartments.length === 0 && (
        <div style={{ 
          textAlign: 'center', 
          padding: '40px', 
          color: '#64748b',
          fontSize: '14px'
        }}>
          No departments found matching your search.
        </div>
      )}
    </div>
  );
};

export default DepartmentView;