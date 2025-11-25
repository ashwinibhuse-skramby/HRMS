// CandidateDashboard.tsx
"use client";
import React, { useState, useMemo } from 'react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import './style.css';
import SearchBar from '@/components/ui/coustum-search-bar/SearchBar';

// TypeScript Interfaces
interface Candidate {
  id: number;
  name: string;
  position: string;
  appliedDate: string;
  email: string;
  phone: string;
  status: 'Selected' | 'In Process' | 'Rejected';
  avatar: string;
}

interface CandidateDashboardProps {
  initialCandidates?: Candidate[];
  onCandidateSelect?: (candidates: Candidate[]) => void;
  onStatusChange?: (candidateId: number, newStatus: Candidate['status']) => void;
}

// Mock API Data
const defaultCandidates: Candidate[] = [
  {
    id: 1,
    name: "Leasie Watson",
    position: "UI/UX Designer",
    appliedDate: "July 14, 2023",
    email: "leasie.w@demo.com",
    phone: "(629) 555-0129",
    status: "Selected",
    avatar: "LW"
  },
  {
    id: 2,
    name: "Floyd Miles",
    position: "Sales Manager",
    appliedDate: "July 14, 2023",
    email: "floyd.m@demo.com",
    phone: "(217) 555-0113",
    status: "In Process",
    avatar: "FM"
  },
  {
    id: 3,
    name: "Theresa Webb",
    position: "Sr. UX Designer",
    appliedDate: "July 14, 2023",
    email: "theresa.w@demo.com",
    phone: "(219) 555-0114",
    status: "In Process",
    avatar: "TW"
  },
  {
    id: 4,
    name: "Darlene Robertson",
    position: "Sr. Python Developer",
    appliedDate: "July 14, 2023",
    email: "darlene.r@demo.com",
    phone: "(505) 555-0125",
    status: "In Process",
    avatar: "DR"
  },
  {
    id: 5,
    name: "Esther Howard",
    position: "BDE",
    appliedDate: "July 14, 2023",
    email: "esther.h@demo.com",
    phone: "(405) 555-0128",
    status: "Rejected",
    avatar: "EH"
  },
  {
    id: 6,
    name: "Darrell Steward",
    position: "HR Executive",
    appliedDate: "July 14, 2023",
    email: "darrell.s@demo.com",
    phone: "(605) 555-0123",
    status: "Rejected",
    avatar: "DS"
  },
  {
    id: 7,
    name: "Ronald Richards",
    position: "Project Manager",
    appliedDate: "July 14, 2023",
    email: "ronald.r@demo.com",
    phone: "(480) 555-0103",
    status: "Selected",
    avatar: "RR"
  },
  {
    id: 8,
    name: "Jacob Jones",
    position: "Business Analyst",
    appliedDate: "July 14, 2023",
    email: "jacob.j@demo.com",
    phone: "(208) 555-0112",
    status: "Selected",
    avatar: "JJ"
  },
  {
    id: 9,
    name: "Cameron Williamson",
    position: "Sr. UI/UX Lead",
    appliedDate: "July 14, 2023",
    email: "cameron.w@demo.com",
    phone: "(671) 555-0110",
    status: "In Process",
    avatar: "CW"
  },
  {
    id: 10,
    name: "Bessie Cooper",
    position: "BDM",
    appliedDate: "July 14, 2023",
    email: "bessie.c@demo.com",
    phone: "(225) 555-0118",
    status: "Rejected",
    avatar: "BC"
  },
  {
    id: 11,
    name: "Kathryn Murphy",
    position: "iOS Developer",
    appliedDate: "July 14, 2023",
    email: "kathryn.m@demo.com",
    phone: "(239) 555-0108",
    status: "Rejected",
    avatar: "KM"
  },
  {
    id: 12,
    name: "Marvin McKinney",
    position: "Delivery Head",
    appliedDate: "July 14, 2023",
    email: "marvin.m@demo.com",
    phone: "(308) 555-0121",
    status: "Selected",
    avatar: "MM"
  }
];

// Utility Functions
const getStatusClass = (status: Candidate['status']): string => {
  switch (status) {
    case 'Selected':
      return 'status-selected';
    case 'In Process':
      return 'status-in-process';
    case 'Rejected':
      return 'status-rejected';
    default:
      return '';
  }
};

const getAvatarColor = (name: string): string => {
  const colors = [
    '#3B82F6', '#10B981', '#F59E0B', '#EF4444', 
    '#8B5CF6', '#EC4899', '#14B8A6', '#F97316'
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
};

// Main Component
const CandidateDashboard: React.FC<CandidateDashboardProps> = ({
  initialCandidates = defaultCandidates,
  onCandidateSelect,
  onStatusChange
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(10);
  const [selectedCandidates, setSelectedCandidates] = useState<number[]>([]);
  const [selectAll, setSelectAll] = useState<boolean>(false);
  const [candidates] = useState<Candidate[]>(initialCandidates);

  // Filtered candidates based on search term
  const filteredCandidates = useMemo(() => {
    if (!searchTerm.trim()) return candidates;
    
    return candidates.filter(candidate =>
      candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.phone.includes(searchTerm)
    );
  }, [searchTerm, candidates]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredCandidates.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCandidates = filteredCandidates.slice(startIndex, startIndex + itemsPerPage);

  // Event Handlers
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1); // Reset to first page on search
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedCandidates([]);
    } else {
      setSelectedCandidates(paginatedCandidates.map(c => c.id));
    }
    setSelectAll(!selectAll);
  };

  const handleSelectCandidate = (id: number) => {
    setSelectedCandidates(prev => {
      const newSelection = prev.includes(id) 
        ? prev.filter(candidateId => candidateId !== id)
        : [...prev, id];
      
      // Callback for parent component
      if (onCandidateSelect) {
        const selectedCandidateObjects = candidates.filter(c => newSelection.includes(c.id));
        onCandidateSelect(selectedCandidateObjects);
      }
      
      return newSelection;
    });
  };

  const handleItemsPerPageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setItemsPerPage(Number(event.target.value));
    setCurrentPage(1);
  };

  const handleStatusChange = (candidateId: number, newStatus: Candidate['status']) => {
    if (onStatusChange) {
      onStatusChange(candidateId, newStatus);
    }
  };

  const renderPaginationButtons = () => {
    const buttons = [];
    const maxVisibleButtons = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisibleButtons / 2));
    let endPage = Math.min(totalPages, startPage + maxVisibleButtons - 1);
    
    if (endPage - startPage + 1 < maxVisibleButtons) {
      startPage = Math.max(1, endPage - maxVisibleButtons + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      buttons.push(
        <button
          key={i}
          onClick={() => setCurrentPage(i)}
          className={`pagination-button ${currentPage === i ? 'active' : ''}`}
        >
          {i}
        </button>
      );
    }

    return buttons;
  };

  return (
    <div className="candidate-dashboard">
      <div className="dashboard-container">
        {/* Header */}
        <div className="dashboard-header">
          {/* <div className="search-container"> */}
            {/* <div className="search-input-wrapper">
            <Search size={20} className="search-icon" />
              <input
                type="text"
                placeholder="Search candidates..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="search-input"
              />
            </div> */}
          {/* </div> */}
          <SearchBar
            placeholder="Search candidates..."
            value={searchTerm}
            onChange={handleSearchChange}     />
        </div>

        {/* Table */}
        <div className="table-container">
          <table className="candidates-table">
            <thead className="table-header">
              <tr>
                <th className="checkbox-column">
                  <input
                    type="checkbox"
                    checked={selectAll}
                    onChange={handleSelectAll}
                    className="table-checkbox"
                  />
                </th>
                <th>Candidate Name</th>
                <th>Applied For</th>
                <th>Applied Date</th>
                <th>Email Address</th>
                <th>Mobile Number</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {paginatedCandidates.map((candidate) => (
                <tr
                  key={candidate.id}
                  className={`table-row ${selectedCandidates.includes(candidate.id) ? 'selected' : ''}`}
                >
                  <td className="table-cell">
                    <input
                      type="checkbox"
                      checked={selectedCandidates.includes(candidate.id)}
                      onChange={() => handleSelectCandidate(candidate.id)}
                      className="table-checkbox"
                    />
                  </td>
                  <td className="table-cell">
                    <div className="candidate-info">
                      <div
                        className="candidate-avatar"
                        style={{ backgroundColor: getAvatarColor(candidate.name) }}
                      >
                        {candidate.avatar}
                      </div>
                      <span className="candidate-name">{candidate.name}</span>
                    </div>
                  </td>
                  <td className="table-cell">{candidate.position}</td>
                  <td className="table-cell">{candidate.appliedDate}</td>
                  <td className="table-cell">{candidate.email}</td>
                  <td className="table-cell">{candidate.phone}</td>
                  <td className="table-cell">
                    <span className={`status-badge ${getStatusClass(candidate.status)}`}>
                      {candidate.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="pagination-container">
          <div className="items-per-page">
            <span>Showing</span>
            <select
              value={itemsPerPage}
              onChange={handleItemsPerPageChange}
              className="items-select"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>

          <div className="pagination-info">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredCandidates.length)} of {filteredCandidates.length} records
          </div>

          <div className="pagination-controls">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="pagination-button"
            >
              <ChevronLeft size={16} />
            </button>

            {renderPaginationButtons()}

            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="pagination-button"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateDashboard;