'use client'

import React, { useState, useEffect } from 'react';
import { MagnifyingGlassIcon, ArrowUpTrayIcon } from '@heroicons/react/24/outline';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import './style.css';
import SearchBar from '@/components/ui/coustum-search-bar/SearchBar';

// TypeScript Interfaces - Data types define karne ke liye
interface Employee {
  id: number;
  name: string;
  avatar: string | null;
  ctc: number;
  salaryPerMonth: number;
  deduction: number;
  status: 'Completed' | 'Pending';
}

interface ApiResponse {
  success: boolean;
  employees: Employee[];
  totalRecords: number;
}

interface PaginationState {
  currentPage: number;
  recordsPerPage: number;
  totalRecords: number;
}

// Component Props Interface
interface PayrollTableProps {
  apiEndpoint?: string;
  showExport?: boolean;
  companyName?: string;
}

// Dummy JSON Data - Production mein ye API se aayega
const dummyEmployeeData: Employee[] = [
  {
    id: 1,
    name: "Leasie Watson",
    avatar: "/api/placeholder/32/32",
    ctc: 45000,
    salaryPerMonth: 3500,
    deduction: 0,
    status: "Completed"
  },
  {
    id: 2,
    name: "Darlene Robertson",
    avatar: "/api/placeholder/32/32",
    ctc: 78000,
    salaryPerMonth: 6400,
    deduction: 100,
    status: "Completed"
  },
  {
    id: 3,
    name: "Jacob Jones",
    avatar: "/api/placeholder/32/32",
    ctc: 60000,
    salaryPerMonth: 5000,
    deduction: 250,
    status: "Completed"
  },
  {
    id: 4,
    name: "Kathryn Murphy",
    avatar: "/api/placeholder/32/32",
    ctc: 34000,
    salaryPerMonth: 2800,
    deduction: 0,
    status: "Pending"
  },
  {
    id: 5,
    name: "Leslie Alexander",
    avatar: "/api/placeholder/32/32",
    ctc: 40000,
    salaryPerMonth: 3400,
    deduction: 0,
    status: "Pending"
  },
  {
    id: 6,
    name: "Chaitanya Lodhe",
    avatar: "/api/placeholder/32/32",
    ctc: 45000,
    salaryPerMonth: 3500,
    deduction: 0,
    status: "Completed"
  },
  {
    id: 7,
    name: "Guy Hawkins",
    avatar: "/api/placeholder/32/32",
    ctc: 55000,
    salaryPerMonth: 4000,
    deduction: 50,
    status: "Pending"
  },
  {
    id: 8,
    name: "Albert Flores",
    avatar: "/api/placeholder/32/32",
    ctc: 60000,
    salaryPerMonth: 5000,
    deduction: 150,
    status: "Completed"
  },
  {
    id: 9,
    name: "Savannah Nguyen",
    avatar: "/api/placeholder/32/32",
    ctc: 25000,
    salaryPerMonth: 2200,
    deduction: 0,
    status: "Pending"
  },
  {
    id: 10,
    name: "Marvin McKinney",
    avatar: "/api/placeholder/32/32",
    ctc: 30000,
    salaryPerMonth: 2700,
    deduction: 0,
    status: "Completed"
  },
  {
    id: 11,
    name: "Jerome Bell",
    avatar: "/api/placeholder/32/32",
    ctc: 78000,
    salaryPerMonth: 6400,
    deduction: 0,
    status: "Completed"
  },
  {
    id: 12,
    name: "Jenny Wilson",
    avatar: "/api/placeholder/32/32",
    ctc: 45000,
    salaryPerMonth: 3500,
    deduction: 100,
    status: "Pending"
  }
];

const PayrollTable: React.FC<PayrollTableProps> = ({
  apiEndpoint = '/api/employees/payroll',
  showExport = true,
  companyName = 'Your Company'
}) => {
  // State variables with proper TypeScript types
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [recordsPerPage, setRecordsPerPage] = useState<number>(10);
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([]);

  // Component mount hone par data load karna
  useEffect(() => {
    fetchEmployeeData();
  }, [apiEndpoint]);

  // Search functionality with debouncing
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const filtered = employees.filter((employee: Employee) =>
        employee.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredEmployees(filtered);
      setCurrentPage(1); // Search ke baad first page par jana
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, employees]);

  // API call function - Real API endpoint yahan lagaenge
  const fetchEmployeeData = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      
      // Real API call - Production mein ye actual endpoint use karenge
      /*
      const response = await fetch(apiEndpoint, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken')}` // If auth required
        }
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      const data: ApiResponse = await response.json();
      setEmployees(data.employees || []);
      setFilteredEmployees(data.employees || []);
      */
      
      // Dummy data use kar rahe hain for now with loading simulation
      setTimeout(() => {
        setEmployees(dummyEmployeeData);
        setFilteredEmployees(dummyEmployeeData);
        setLoading(false);
      }, 1000);
      
    } catch (error) {
      console.error('API call mein error:', error);
      setError(error instanceof Error ? error.message : 'Something went wrong');
      setLoading(false);
    }
  };

  // PDF Export functionality with proper typing
  const exportToPDF = (): void => {
    try {
      const doc = new jsPDF();
      
      // PDF title add karna
      doc.setFontSize(20);
      doc.setFont('helvetica', 'bold');
      doc.text(`${companyName} - Payroll Report`, 14, 22);
      
      // Current date add karna
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      doc.text(`Generated on: ${new Date().toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })}`, 14, 32);
      
      // Search filter info
      if (searchTerm) {
        doc.setFontSize(10);
        doc.text(`Filtered by: "${searchTerm}"`, 14, 42);
      }
      
      // Table data prepare karna with proper typing
      const tableData = filteredEmployees.map((emp: Employee) => ({
        name: emp.name,
        ctc: `₹${emp.ctc.toLocaleString('en-IN')}`,
        salary: `₹${emp.salaryPerMonth.toLocaleString('en-IN')}`,
        deduction: emp.deduction ? `₹${emp.deduction.toLocaleString('en-IN')}` : '-',
        status: emp.status
      }));
      
      // Table add karna PDF mein
      autoTable(doc, {
        head: [['Employee Name', 'CTC (Annual)', 'Monthly Salary', 'Deduction', 'Status']],
        body: tableData.map(row => [row.name, row.ctc, row.salary, row.deduction, row.status]),
        startY: searchTerm ? 50 : 40,
        styles: {
          fontSize: 10,
          cellPadding: 4,
          overflow: 'linebreak',
          cellWidth: 'wrap',
        },
        headStyles: {
          fillColor: [109, 74, 255],
          textColor: 255,
          fontStyle: 'bold',
        },
        alternateRowStyles: {
          fillColor: [248, 250, 252],
        },
        margin: { top: 50 },
      });
      
      // Footer add karna
      const pageCount = (doc as any).getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.text(
          `Page ${i} of ${pageCount} | Total Records: ${filteredEmployees.length}`,
          14,
          doc.internal.pageSize.height - 10
        );
      }
      
      // PDF download karna
      const fileName = `payroll-report-${new Date().toISOString().split('T')[0]}.pdf`;
      doc.save(fileName);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  // Pagination calculations with proper typing
  const totalRecords: number = filteredEmployees.length;
  const totalPages: number = Math.ceil(totalRecords / recordsPerPage);
  const startIndex: number = (currentPage - 1) * recordsPerPage;
  const endIndex: number = startIndex + recordsPerPage;
  const currentRecords: Employee[] = filteredEmployees.slice(startIndex, endIndex);

  // Status badge color function with proper typing
  const getStatusColor = (status: Employee['status']): string => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'status-completed';
      case 'pending':
        return 'status-pending';
      default:
        return 'status-default';
    }
  };

  // Handle page change
  const handlePageChange = (page: number): void => {
    setCurrentPage(page);
  };

  // Handle records per page change
  const handleRecordsPerPageChange = (records: number): void => {
    setRecordsPerPage(records);
    setCurrentPage(1);
  };

  // Generate page numbers for pagination
  const getPageNumbers = (): number[] => {
    const pages: number[] = [];
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(totalPages, startPage + 4);
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  // Loading state
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading payroll data...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="error-container">
        <div className="error-icon">❌</div>
        <h3>Error Loading Data</h3>
        <p>{error}</p>
        <button onClick={fetchEmployeeData} className="retry-btn">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="employee-page">
      {/* Header Section */}
      <div className="employee-header">
        {/* <div className="search-wrapper">
          <MagnifyingGlassIcon className="search-icon" />
          <input
            type="text"
            placeholder="Search employees..."
            className="search-input"
            value={searchTerm}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
          />
        </div> */}
        <SearchBar
          placeholder="Search employees..."
          value={searchTerm}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                  />
        
        {showExport && (
          <div className="header-actions">
            <button 
              className="export-btn" 
              onClick={exportToPDF}
              disabled={filteredEmployees.length === 0}
            >
              <ArrowUpTrayIcon className="btn-icon" />
              <span>Export PDF</span>
            </button>
          </div>
        )}
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Employees</h3>
          <p>{employees.length}</p>
        </div>
        <div className="stat-card">
          <h3>Completed</h3>
          <p>{employees.filter(emp => emp.status === 'Completed').length}</p>
        </div>
        <div className="stat-card">
          <h3>Pending</h3>
          <p>{employees.filter(emp => emp.status === 'Pending').length}</p>
        </div>
        <div className="stat-card">
          <h3>Total Payroll</h3>
          <p>₹{employees.reduce((sum, emp) => sum + emp.salaryPerMonth, 0).toLocaleString('en-IN')}</p>
        </div>
      </div>

      {/* Table Section */}
      <div className="employee-table-wrapper">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>CTC (Annual)</th>
              <th>Monthly Salary</th>
              <th>Deduction</th>
              <th>Net Pay</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {currentRecords.length > 0 ? (
              currentRecords.map((employee: Employee) => (
                <tr key={employee.id}>
                  <td>
                    <div className="employee-info">
                      <img
                        src={employee.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(employee.name)}&background=6d4aff&color=fff`}
                        alt={employee.name}
                        className="employee-avatar"
                        onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                          e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(employee.name)}&background=6d4aff&color=fff`;
                        }}
                      />
                      <span className="employee-name">{employee.name}</span>
                    </div>
                  </td>
                  <td className="amount">₹{employee.ctc.toLocaleString('en-IN')}</td>
                  <td className="amount">₹{employee.salaryPerMonth.toLocaleString('en-IN')}</td>
                  <td className="amount deduction">
                    {employee.deduction ? `-₹${employee.deduction.toLocaleString('en-IN')}` : '-'}
                  </td>
                  <td className="amount net-pay">
                    ₹{(employee.salaryPerMonth - employee.deduction).toLocaleString('en-IN')}
                  </td>
                  <td>
                    <span className={`status-tag ${getStatusColor(employee.status)}`}>
                      {employee.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="no-data">
                  {searchTerm ? `No employees found matching "${searchTerm}".` : 'No data available.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Section */}
      {totalRecords > 0 && (
        <div className="pagination-wrapper">
          <div className="showing-info">
            <label>
              Showing
              <select
                value={recordsPerPage}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => 
                  handleRecordsPerPageChange(Number(e.target.value))
                }
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
            </label>
            <span>
              Showing {Math.min(startIndex + 1, totalRecords)} to {Math.min(endIndex, totalRecords)} of {totalRecords} records
              {searchTerm && ` (filtered from ${employees.length} total)`}
            </span>
          </div>
          
          <div className="pagination-buttons">
            <button
              onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              ‹
            </button>
            
            {getPageNumbers().map((pageNum: number) => (
              <button
                key={pageNum}
                className={currentPage === pageNum ? 'active' : ''}
                onClick={() => handlePageChange(pageNum)}
                aria-label={`Page ${pageNum}`}
              >
                {pageNum}
              </button>
            ))}
            
            <button
              onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              aria-label="Next page"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PayrollTable;