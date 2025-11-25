"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  PlusIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import "bootstrap/dist/css/bootstrap.min.css";
import "./style.css";
import SearchBar from "@/components/ui/coustum-search-bar/SearchBar";

// Employee data interface - ye structure define karta hai employee ka
interface Employee {
  id: number;
  name: string;
  employeeId: string;
  department: string;
  designation: string;
  type: "Full Time" | "Part Time" | "Contract" | "Intern";
  status: "Active" | "Inactive" | "On Leave";
  avatar?: string;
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

// Pagination interface - pagination ke liye
interface PaginationState {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
}

const AllEmployeeTable: React.FC = () => {
  // State variables - component ki saari states
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [showFilter, setShowFilter] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Filter states
  const [filters, setFilters] = useState<FilterState>({
    department: [],
    designation: [],
    type: [],
    status: [],
  });

  // Pagination state
  const [pagination, setPagination] = useState<PaginationState>({
    currentPage: 1,
    itemsPerPage: 10,
    totalItems: 0,
  });

  // Dynamic filter options - ye options data se generate honge
  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    department: [],
    designation: [],
    type: [],
    status: [],
  });

  // Sample JSON data - ye actual me API se ayega
  const sampleEmployeeData: Employee[] = [
    {
      id: 1,
      name: "Darlene Robertson",
      employeeId: "345321231",
      department: "Design",
      designation: "UI/UX Designer",
      type: "Full Time",
      status: "Active",
    },
    {
      id: 2,
      name: "Floyd Miles",
      employeeId: "987890345",
      department: "Development",
      designation: "PHP Developer",
      type: "Full Time",
      status: "Active",
    },
    {
      id: 3,
      name: "Cody Fisher",
      employeeId: "453367122",
      department: "Sales",
      designation: "Sales Manager",
      type: "Full Time",
      status: "Active",
    },
    {
      id: 4,
      name: "Dianne Russell",
      employeeId: "345321231",
      department: "Sales",
      designation: "BDM",
      type: "Part Time",
      status: "Active",
    },
    {
      id: 5,
      name: "Savannah Nguyen",
      employeeId: "453677881",
      department: "Design",
      designation: "Design Lead",
      type: "Full Time",
      status: "Active",
    },
    {
      id: 6,
      name: "Jacob Jones",
      employeeId: "009918765",
      department: "Development",
      designation: "Python Developer",
      type: "Contract",
      status: "Active",
    },
    {
      id: 7,
      name: "Marvin McKinney",
      employeeId: "258870122",
      department: "Development",
      designation: "Sr UI Developer",
      type: "Full Time",
      status: "On Leave",
    },
    {
      id: 8,
      name: "Brooklyn Simmons",
      employeeId: "124355111",
      department: "PM",
      designation: "Project Manager",
      type: "Full Time",
      status: "Active",
    },
    {
      id: 9,
      name: "Kristin Watson",
      employeeId: "435540009",
      department: "HR",
      designation: "HR Executive",
      type: "Full Time",
      status: "Active",
    },
    {
      id: 10,
      name: "Kathryn Murphy",
      employeeId: "009812890",
      department: "Development",
      designation: "React JS Developer",
      type: "Full Time",
      status: "Active",
    },
    {
      id: 11,
      name: "Arlene McCoy",
      employeeId: "671190345",
      department: "Development",
      designation: "Node JS Developer",
      type: "Full Time",
      status: "Active",
    },
    {
      id: 12,
      name: "Devon Lane",
      employeeId: "091235412",
      department: "BA",
      designation: "Business Analyst",
      type: "Contract",
      status: "Inactive",
    },
  ];

  // API Functions - ye functions actual API calls ke liye use karenge

  // Employees fetch karne ke liye API call
  const fetchEmployees = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      // Actual API call - ye line uncomment karke real API use kar sakte hai
      // const response = await fetch('/api/employees');
      // const data = await response.json();

      // Simulating API call with sample data - demo ke liye
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Loading simulation
      const data = sampleEmployeeData;

      setEmployees(data);
      setFilteredEmployees(data);
      setPagination((prev) => ({ ...prev, totalItems: data.length }));

      // Generate dynamic filter options from data
      generateFilterOptions(data);
    } catch (err) {
      setError("Failed to fetch employees. Please try again.");
      console.error("API Error:", err);
    } finally {
      setLoading(false);
    }
  };

  // Employee delete karne ke liye API call
  const deleteEmployee = async (id: number): Promise<void> => {
    try {
      // Actual API call for delete
      // await fetch(`/api/employees/${id}`, { method: 'DELETE' });

      // Demo - local state se remove kar rahe hai
      const updatedEmployees = employees.filter((emp) => emp.id !== id);
      setEmployees(updatedEmployees);
      applyFiltersAndSearch(updatedEmployees);
    } catch (err) {
      setError("Failed to delete employee.");
      console.error("Delete Error:", err);
    }
  };

  // Dynamic filter options generate karne ka function
  const generateFilterOptions = (employeeData: Employee[]): void => {
    const departments = [...new Set(employeeData.map((emp) => emp.department))];
    const designations = [
      ...new Set(employeeData.map((emp) => emp.designation)),
    ];
    const types = [...new Set(employeeData.map((emp) => emp.type))];
    const statuses = [...new Set(employeeData.map((emp) => emp.status))];

    setFilterOptions({
      department: departments,
      designation: designations,
      type: types,
      status: statuses,
    });
  };

  // Component mount hone par data fetch karna
  useEffect(() => {
    fetchEmployees();
  }, []);

  // Search aur filter apply karne ka combined function
  const applyFiltersAndSearch = (
    employeeData: Employee[] = employees
  ): void => {
    let filtered = [...employeeData];

    // Search filter apply karna
    if (searchTerm.trim()) {
      filtered = filtered.filter(
        (emp) =>
          emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          emp.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
          emp.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
          emp.designation.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Department filter apply karna
    if (filters.department.length > 0) {
      filtered = filtered.filter((emp) =>
        filters.department.includes(emp.department)
      );
    }

    // Designation filter apply karna
    if (filters.designation.length > 0) {
      filtered = filtered.filter((emp) =>
        filters.designation.includes(emp.designation)
      );
    }

    // Type filter apply karna
    if (filters.type.length > 0) {
      filtered = filtered.filter((emp) => filters.type.includes(emp.type));
    }

    // Status filter apply karna
    if (filters.status.length > 0) {
      filtered = filtered.filter((emp) => filters.status.includes(emp.status));
    }

    setFilteredEmployees(filtered);
    setPagination((prev) => ({
      ...prev,
      totalItems: filtered.length,
      currentPage: 1,
    }));
  };

  // Search aur filter changes par effect
  useEffect(() => {
    applyFiltersAndSearch();
  }, [searchTerm, filters]);

  // Filter change handle karne ka function
  const handleFilterChange = (filterType: FilterType, value: string): void => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: prev[filterType].includes(value)
        ? prev[filterType].filter((item) => item !== value)
        : [...prev[filterType], value],
    }));
  };

  // All filters clear karne ka function
  const clearFilters = (): void => {
    setFilters({
      department: [],
      designation: [],
      type: [],
      status: [],
    });
  };

  // Filter apply karne ka function
  const applyFilters = (): void => {
    setShowFilter(false);
    // Filters already applied through useEffect
  };

  // Search input change handle karna
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setSearchTerm(e.target.value);
  };

  // Filter toggle karna
  const toggleFilter = (): void => {
    setShowFilter(!showFilter);
  };

  // Filter close karna
  const closeFilter = (): void => {
    setShowFilter(false);
  };

  // Items per page change karna
  const handleItemsPerPageChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ): void => {
    const newItemsPerPage = parseInt(e.target.value);
    setPagination((prev) => ({
      ...prev,
      itemsPerPage: newItemsPerPage,
      currentPage: 1,
    }));
  };

  // Page change karna
  const handlePageChange = (page: number): void => {
    setPagination((prev) => ({ ...prev, currentPage: page }));
  };

  // Delete confirmation
  const handleDelete = (id: number, name: string): void => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      deleteEmployee(id);
    }
  };

  // Pagination calculations
  const startIndex = (pagination.currentPage - 1) * pagination.itemsPerPage;
  const endIndex = startIndex + pagination.itemsPerPage;
  const paginatedEmployees = filteredEmployees.slice(startIndex, endIndex);
  const totalPages = Math.ceil(pagination.totalItems / pagination.itemsPerPage);

  // Status badge class get karne ka function
  const getStatusClass = (status: string): string => {
    switch (status) {
      case "Active":
        return "status-active";
      case "Inactive":
        return "status-inactive";
      case "On Leave":
        return "status-on-leave";
      default:
        return "status-default";
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="employee-page container-fluid">
        <div className="loading-container">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading employees...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="employee-page container-fluid">
        <div className="alert alert-danger" role="alert">
          {error}
          <button
            className="btn btn-outline-primary ms-3"
            onClick={fetchEmployees}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="employee-page container-fluid">
      {/* Header */}
      <div className="employee-header row g-2 mb-3">
        {/* Search box */}
        <div className="col-12 col-md-6">
          {/* <div className="search-wrapper w-100">
            <MagnifyingGlassIcon className="search-icon" />
            <input
              type="text"
              placeholder="Search employees..."
              className="search-input"
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div> */}
          <SearchBar
            placeholder="Search employees..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>

        {/* Buttons */}
        <div className="col-12 col-md-6 d-flex flex-wrap justify-content-md-end gap-2">
          <Link href="/employees/main" style={{ textDecoration: "none" }}>
            <button className="add-btn">
              <PlusIcon className="btn-icon" />
              <span>Add New Employee</span>
            </button>
          </Link>
          <button className="filter-btn" title="Filter" onClick={toggleFilter}>
            <FunnelIcon className="btn-icon" />
            <span>Filter</span>
            {(filters.department.length > 0 ||
              filters.designation.length > 0 ||
              filters.type.length > 0 ||
              filters.status.length > 0) && (
              <span className="filter-badge">
                {filters.department.length +
                  filters.designation.length +
                  filters.type.length +
                  filters.status.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Filter Popup */}
      {showFilter && (
        <div className="filter-overlay">
          <div className="filter-popup">
            <div className="filter-header">
              <h5>Filter Employees</h5>
              <button className="close-btn" onClick={closeFilter} type="button">
                <XMarkIcon className="close-icon" />
              </button>
            </div>

            <div className="filter-content">
              {/* Department Filter */}
              <div className="filter-section">
                <label className="filter-label">
                  Department ({filterOptions.department.length})
                </label>
                <div className="filter-options">
                  {filterOptions.department.map((option: string) => (
                    <div key={option} className="filter-option">
                      <input
                        type="checkbox"
                        id={`dept-${option}`}
                        checked={filters.department.includes(option)}
                        onChange={() =>
                          handleFilterChange("department", option)
                        }
                      />
                      <label htmlFor={`dept-${option}`}>{option}</label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Designation Filter */}
              <div className="filter-section">
                <label className="filter-label">
                  Designation ({filterOptions.designation.length})
                </label>
                <div className="filter-options">
                  {filterOptions.designation.map((option: string) => (
                    <div key={option} className="filter-option">
                      <input
                        type="checkbox"
                        id={`desig-${option}`}
                        checked={filters.designation.includes(option)}
                        onChange={() =>
                          handleFilterChange("designation", option)
                        }
                      />
                      <label htmlFor={`desig-${option}`}>{option}</label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Type Filter */}
              <div className="filter-section">
                <label className="filter-label">
                  Employment Type ({filterOptions.type.length})
                </label>
                <div className="filter-options">
                  {filterOptions.type.map((option: string) => (
                    <div key={option} className="filter-option">
                      <input
                        type="checkbox"
                        id={`type-${option}`}
                        checked={filters.type.includes(option)}
                        onChange={() => handleFilterChange("type", option)}
                      />
                      <label htmlFor={`type-${option}`}>{option}</label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status Filter */}
              <div className="filter-section">
                <label className="filter-label">
                  Status ({filterOptions.status.length})
                </label>
                <div className="filter-options">
                  {filterOptions.status.map((option: string) => (
                    <div key={option} className="filter-option">
                      <input
                        type="checkbox"
                        id={`status-${option}`}
                        checked={filters.status.includes(option)}
                        onChange={() => handleFilterChange("status", option)}
                      />
                      <label htmlFor={`status-${option}`}>{option}</label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="filter-actions">
              <button
                className="clear-btn"
                onClick={clearFilters}
                type="button"
              >
                Clear All
              </button>
              <button
                className="apply-btn"
                onClick={applyFilters}
                type="button"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Results Summary */}
      {(searchTerm ||
        filters.department.length > 0 ||
        filters.designation.length > 0 ||
        filters.type.length > 0 ||
        filters.status.length > 0) && (
        <div className="results-summary mb-3">
          <div className="alert alert-info d-flex justify-content-between align-items-center">
            <span>
              Showing {filteredEmployees.length} of {employees.length} employees
              {searchTerm && ` for "${searchTerm}"`}
            </span>
            <button
              className="btn btn-sm btn-outline-primary"
              onClick={() => {
                setSearchTerm("");
                clearFilters();
              }}
            >
              Clear All Filters
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="employee-table-wrapper">
        <div className="table-responsive">
          <table className="employee-table table">
            <thead>
              <tr>
                <th className="th-name">Employee Name</th>
                <th className="th-id d-none d-md-table-cell">Employee ID</th>
                <th className="th-dept d-none d-lg-table-cell">Department</th>
                <th className="th-designation d-none d-xl-table-cell">
                  Designation
                </th>
                <th className="th-type d-none d-lg-table-cell">Type</th>
                <th className="th-status">Status</th>
                <th className="th-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedEmployees.length > 0 ? (
                paginatedEmployees.map((employee) => (
                  <tr key={employee.id}>
                    <td className="td-name">
                      <div className="employee-info">
                        <div className="employee-avatar">
                          {employee.avatar ? (
                            <img src={employee.avatar} alt={employee.name} />
                          ) : (
                            <div className="avatar-placeholder">
                              {employee.name.charAt(0).toUpperCase()}
                            </div>
                          )}
                        </div>
                        <div className="employee-details">
                          <span className="employee-name">{employee.name}</span>
                          <div className="mobile-info d-md-none">
                            <small className="employee-id-mobile">
                              ID: {employee.employeeId}
                            </small>
                            <small className="department-mobile d-lg-none">
                              {employee.department}
                            </small>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="td-id d-none d-md-table-cell">
                      <span className="employee-id">{employee.employeeId}</span>
                    </td>
                    <td className="td-dept d-none d-lg-table-cell">
                      <span className="department">{employee.department}</span>
                    </td>
                    <td className="td-designation d-none d-xl-table-cell">
                      <span className="designation">
                        {employee.designation}
                      </span>
                    </td>
                    <td className="td-type d-none d-lg-table-cell">
                      <span className="type">{employee.type}</span>
                    </td>
                    <td className="td-status">
                      <span
                        className={`status-tag ${getStatusClass(
                          employee.status
                        )}`}
                      >
                        {employee.status}
                      </span>
                      <div className="mobile-extra-info d-xl-none">
                        <small className="designation-mobile d-xl-none">
                          {employee.designation}
                        </small>
                        <small className="type-mobile d-lg-none">
                          {employee.type}
                        </small>
                      </div>
                    </td>
                    <td className="td-actions">
                      <div className="action-icons">
                        <Link href={"/employeedetails"}>
                          <div
                            className="action-btn view-btn"
                            title="View Details"
                            onClick={() =>
                              console.log("View employee:", employee.id)
                            }
                          >
                            <EyeIcon className="action-icon" />
                          </div>
                        </Link>
                        <div
                          className="action-btn edit-btn"
                          title="Edit Employee"
                          onClick={() =>
                            console.log("Edit employee:", employee.id)
                          }
                        >
                          <PencilIcon className="action-icon" />
                        </div>
                        <div
                          className="action-btn delete-btn"
                          title="Delete Employee"
                          onClick={() =>
                            handleDelete(employee.id, employee.name)
                          }
                        >
                          <TrashIcon className="action-icon" />
                        </div>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="no-data">
                    <div className="no-data-message">
                      <p>No employees found</p>
                      {(searchTerm || filters.department.length > 0) && (
                        <button
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => {
                            setSearchTerm("");
                            clearFilters();
                          }}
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
        </div>
      </div>

      {/* Pagination */}
      {filteredEmployees.length > 0 && (
        <div className="pagination-wrapper row mt-3">
          <div className="col-12 col-md-6 mb-2 mb-md-0">
            <div className="showing-info d-flex flex-wrap align-items-center gap-2">
              <label className="d-flex align-items-center gap-2">
                Showing
                <select
                  value={pagination.itemsPerPage}
                  onChange={handleItemsPerPageChange}
                  className="form-select form-select-sm"
                >
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                </select>
              </label>
              <span>
                Showing {startIndex + 1} to{" "}
                {Math.min(endIndex, filteredEmployees.length)} of{" "}
                {filteredEmployees.length} records
              </span>
            </div>
          </div>
          <div className="col-12 col-md-6 d-flex justify-content-md-end">
            <div className="pagination-buttons">
              <button
                type="button"
                onClick={() => handlePageChange(pagination.currentPage - 1)}
                disabled={pagination.currentPage === 1}
              >
                &lt;
              </button>

              {/* Page numbers */}
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((page) => {
                  // Show first page, last page, current page and 2 pages around current
                  return (
                    page === 1 ||
                    page === totalPages ||
                    Math.abs(page - pagination.currentPage) <= 1
                  );
                })
                .map((page, index, arr) => (
                  <span key={page}>
                    {/* Add dots if there's a gap */}
                    {index > 0 && arr[index - 1] < page - 1 && (
                      <span className="pagination-dots">...</span>
                    )}
                    <button
                      type="button"
                      className={
                        pagination.currentPage === page ? "active" : ""
                      }
                      onClick={() => handlePageChange(page)}
                    >
                      {page}
                    </button>
                  </span>
                ))}

              <button
                type="button"
                onClick={() => handlePageChange(pagination.currentPage + 1)}
                disabled={pagination.currentPage === totalPages}
              >
                &gt;
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllEmployeeTable;
