"use client";
import React, { useState, useEffect } from "react";

interface LeaveRequest {
  id: string;
  leaveType: string;
  from: string;
  to: string;
  days: number;
  isHalfDay: boolean;
  status: "Pending" | "Approved" | "Rejected";
  reason: string;
  approver: string;
  appliedDate: string;
}

interface LeaveStats {
  available: number;
  compensatory: number;
  deducted: number;
  pending: number;
}

const LeaveManagement: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingLeave, setEditingLeave] = useState<LeaveRequest | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage] = useState(6);

  const [leaveStats, setLeaveStats] = useState<LeaveStats>({
    available: 20,
    compensatory: 2,
    deducted: 5,
    pending: 2,
  });

  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([
    {
      id: "1",
      leaveType: "Casual",
      from: "2024-12-31",
      to: "2025-01-10",
      days: 1,
      isHalfDay: false,
      status: "Pending",
      reason: "Travelling to village",
      approver: "Avinash",
      appliedDate: "2024-12-20",
    },
    {
      id: "2",
      leaveType: "Casual",
      from: "2024-12-31",
      to: "2024-12-31",
      days: 2,
      isHalfDay: false,
      status: "Rejected",
      reason: "Sorry ! I can't approve",
      approver: "Avinash",
      appliedDate: "2024-12-25",
    },
    {
      id: "3",
      leaveType: "Casual",
      from: "2024-12-25",
      to: "2024-12-25",
      days: 1,
      isHalfDay: false,
      status: "Approved",
      reason: "Travelling to village",
      approver: "Avinash",
      appliedDate: "2024-12-20",
    },
    {
      id: "4",
      leaveType: "Sick",
      from: "2024-12-10",
      to: "2024-12-13",
      days: 4,
      isHalfDay: false,
      status: "Approved",
      reason: "Medical checkup",
      approver: "Avinash",
      appliedDate: "2024-12-08",
    },
    {
      id: "5",
      leaveType: "Earned",
      from: "2024-11-08",
      to: "2024-11-13",
      days: 6,
      isHalfDay: false,
      status: "Approved",
      reason: "Family function",
      approver: "Avinash",
      appliedDate: "2024-11-01",
    },
  ]);

  const [formData, setFormData] = useState({
    leaveType: "Casual",
    halfDay: false,
    from: "",
    to: "",
    applyTo: "Avinash",
    reason: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Calculate stats whenever leave requests change
  useEffect(() => {
    const pending = leaveRequests.filter(
      (req) => req.status === "Pending"
    ).length;
    const approved = leaveRequests.filter((req) => req.status === "Approved");
    const deducted = approved.reduce((sum, req) => sum + req.days, 0);

    setLeaveStats((prev) => ({
      ...prev,
      pending,
      deducted,
      available: 20 - deducted,
    }));
  }, [leaveRequests]);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.from) newErrors.from = "From date is required";
    if (!formData.halfDay && !formData.to) newErrors.to = "To date is required";
    if (!formData.reason.trim()) newErrors.reason = "Reason is required";

    if (
      formData.from &&
      formData.to &&
      new Date(formData.from) > new Date(formData.to)
    ) {
      newErrors.to = "To date must be after from date";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateDays = (from: string, to: string, isHalfDay: boolean) => {
    if (isHalfDay) return 0.5;

    if (!from || !to) return 0;

    const fromDate = new Date(from);
    const toDate = new Date(to);

    // Calculate business days (excluding weekends)
    let days = 0;
    const currentDate = new Date(fromDate);

    while (currentDate <= toDate) {
      const dayOfWeek = currentDate.getDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        days++;
      }
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return days;
  };

  const handleApplyLeave = () => {
    setEditingLeave(null);
    setFormData({
      leaveType: "Casual",
      halfDay: false,
      from: "",
      to: "",
      applyTo: "Avinash",
      reason: "",
    });
    setErrors({});
    setShowModal(true);
  };

  const handleEditLeave = (leave: LeaveRequest) => {
    if (leave.status !== "Pending") {
      alert("Can only edit pending leaves");
      return;
    }

    setEditingLeave(leave);
    setFormData({
      leaveType: leave.leaveType,
      halfDay: leave.isHalfDay,
      from: leave.from,
      to: leave.to,
      applyTo: leave.approver,
      reason: leave.reason,
    });
    setErrors({});
    setShowModal(true);
  };

  const handleDeleteLeave = (id: string) => {
    const leave = leaveRequests.find((l) => l.id === id);
    if (leave && leave.status !== "Pending") {
      alert("Can only delete pending leaves");
      return;
    }

    if (id) {
      setLeaveRequests((prev) => prev.filter((leave) => leave.id !== id));
    }
  };

  const handleStatusChange = (
    id: string,
    newStatus: "Approved" | "Rejected"
  ) => {
    setLeaveRequests((prev) =>
      prev.map((leave) =>
        leave.id === id ? { ...leave, status: newStatus } : leave
      )
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    const days = calculateDays(formData.from, formData.to, formData.halfDay);

    if (editingLeave) {
      setLeaveRequests((prev) =>
        prev.map((leave) =>
          leave.id === editingLeave.id
            ? {
                ...leave,
                leaveType: formData.leaveType,
                from: formData.from,
                to: formData.halfDay ? formData.from : formData.to,
                days,
                isHalfDay: formData.halfDay,
                reason: formData.reason,
                approver: formData.applyTo,
              }
            : leave
        )
      );
    } else {
      const newLeave: LeaveRequest = {
        id: Date.now().toString(),
        leaveType: formData.leaveType,
        from: formData.from,
        to: formData.halfDay ? formData.from : formData.to,
        days,
        isHalfDay: formData.halfDay,
        status: "Pending",
        reason: formData.reason,
        approver: formData.applyTo,
        appliedDate: new Date().toISOString().split("T")[0],
      };
      setLeaveRequests((prev) => [newLeave, ...prev]);
    }

    setShowModal(false);
    setEditingLeave(null);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Pagination logic
  const totalPages = Math.ceil(leaveRequests.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentRequests = leaveRequests.slice(startIndex, endIndex);

  return (
    <>
      <style>{`
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        .stats-card {
          border-radius: 12px;
          padding: 24px;
          text-align: center;
          min-width: 150px;
        }
        
        .stats-card-green {
          background-color: #f0f9ff;
          border: 1px solid #e0f2fe;
        }
        
        .stats-card-gray {
          background-color: #f8f9fa;
          border: 1px solid #e9ecef;
        }
        
        .stats-card-red {
          background-color: #fef2f2;
          border: 1px solid #fecaca;
        }
        
        .stats-card-yellow {
          background-color: #fffbeb;
          border: 1px solid #fde68a;
        }
        
        .stats-number {
          font-size: 2.5rem;
          font-weight: bold;
          margin-bottom: 8px;
        }
        
        .stats-label {
          font-size: 0.875rem;
          color: #6b7280;
          font-weight: 500;
        }
        
        .status-pending {
          background-color: #fef3c7;
          color: #92400e;
        }
        
        .status-approved {
          background-color: #d1fae5;
          color: #065f46;
        }
        
        .status-rejected {
          background-color: #fee2e2;
          color: #991b1b;
        }
        
        .action-btn {
          border: none;
          background: none;
          padding: 4px 8px;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .action-btn:hover {
          background-color: rgba(0,0,0,0.05);
        }
        
        .action-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1050;
          padding: 16px;
        }
        
        .modal-content-custom {
          background: white;
          border-radius: 8px;
          width: 100%;
          max-width: 700px;
          max-height: 90vh;
          overflow-y: auto;
        }
        
        .modal-header-custom {
          background-color: #7f56d9;
          color: white;
          padding: 16px 24px;
          border-radius: 8px 8px 0 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .close-btn {
          background: none;
          border: none;
          color: white;
          font-size: 24px;
          cursor: pointer;
          padding: 4px 8px;
          border-radius: 4px;
        }
        
        .close-btn:hover {
          background-color: rgba(255,255,255,0.2);
        }
        
        .table-responsive {
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          border-radius: 8px;
          overflow: hidden;
        }
        
        .pagination-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.875rem;
          color: #6b7280;
          margin-top: 16px;
        }
        
        .days-display {
          background-color: #eff6ff;
          color: #1e40af;
          padding: 12px;
          border-radius: 8px;
          margin-bottom: 16px;
        }
        
        .character-count {
          text-align: right;
          font-size: 0.75rem;
          color: #6b7280;
          margin-top: 4px;
        }
      `}</style>

      <div className="container-fluid p-4">
        {/* Stats Cards */}
        <div className="row g-3 mb-4">
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="stats-card stats-card-green">
              <div className="stats-number text-success">
                {leaveStats.available}
              </div>
              <div className="stats-label">
                Available
                <br />
                Leaves
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="stats-card stats-card-gray">
              <div className="stats-number text-muted">
                {leaveStats.compensatory}
              </div>
              <div className="stats-label">
                Compensatory
                <br />
                Balance
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="stats-card stats-card-red">
              <div className="stats-number text-danger">
                {leaveStats.deducted}
              </div>
              <div className="stats-label">
                Deducted
                <br />
                Leaves
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="stats-card stats-card-yellow">
              <div className="stats-number text-warning">
                {leaveStats.pending}
              </div>
              <div className="stats-label">
                Pending
                <br />
                Leave requests
              </div>
            </div>
          </div>
        </div>

        {/* Apply Leave Button */}
        <div className="d-flex justify-content-end mb-3">
          <button
            className="px-4"
            onClick={handleApplyLeave}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "#7f56d9",
              color: "#fff",
              padding: "10px 20px",
              border: "none",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: 500,
              cursor: "pointer",
              transition: "background-color 0.2s ease",
            }}
          >
            Apply Leave
          </button>
        </div>

        {/* Leave Table */}
        <div className="table-responsive bg-white mb-5">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>Leave Type</th>
                <th>From</th>
                <th>To</th>
                <th>Days</th>
                <th>Status</th>
                <th>Reason</th>
                <th>Approver</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentRequests.map((leave) => (
                <tr key={leave.id}>
                  <td>
                    {leave.leaveType}
                    {leave.isHalfDay && (
                      <span className="badge bg-info ms-1">Half Day</span>
                    )}
                  </td>
                  <td>{formatDate(leave.from)}</td>
                  <td>{formatDate(leave.to)}</td>
                  <td>{leave.days}</td>
                  <td>
                    <span
                      className={`badge ${
                        leave.status === "Pending"
                          ? "status-pending"
                          : leave.status === "Approved"
                          ? "status-approved"
                          : "status-rejected"
                      }`}
                    >
                      {leave.status}
                    </span>
                  </td>
                  <td>
                    <span
                      style={{
                        maxWidth: "200px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        display: "block",
                      }}
                    >
                      {leave.reason}
                    </span>
                  </td>
                  <td>{leave.approver}</td>
                  <td>
                    <div className="d-flex gap-1">
                      <button
                        className="action-btn"
                        onClick={() => handleEditLeave(leave)}
                        title="Edit"
                        disabled={leave.status !== "Pending"}
                      >
                        📝
                      </button>
                      <button
                        className="action-btn"
                        onClick={() => handleDeleteLeave(leave.id)}
                        title="Delete"
                        disabled={leave.status !== "Pending"}
                      >
                        🗑️
                      </button>
                      {leave.status === "Pending" && (
                        <>
                          <button
                            className="action-btn text-success"
                            onClick={() =>
                              handleStatusChange(leave.id, "Approved")
                            }
                            title="Approve"
                          >
                            ✓
                          </button>
                          <button
                            className="action-btn text-danger"
                            onClick={() =>
                              handleStatusChange(leave.id, "Rejected")
                            }
                            title="Reject"
                          >
                            ✗
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="pagination-info">
          <span>Rows per page: {rowsPerPage}</span>
          <div className="d-flex align-items-center gap-3">
            <span>
              {startIndex + 1}-{Math.min(endIndex, leaveRequests.length)} of{" "}
              {leaveRequests.length}
            </span>
            <div className="d-flex gap-1">
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                ‹
              </button>
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={currentPage === totalPages}
              >
                ›
              </button>
            </div>
          </div>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="modal-overlay">
            <div className="modal-content-custom">
              {/* Modal Header */}
              <div className="modal-header-custom">
                <h5 className="mb-0">
                  {editingLeave ? "Edit Leave Request" : "Apply for Leave"}
                </h5>
                <button
                  className="close-btn"
                  onClick={() => setShowModal(false)}
                >
                  ×
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-4">
                <div>
                  {/* Leave Type */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Leave Type</label>
                    <select
                      className="form-select"
                      value={formData.leaveType}
                      onChange={(e) =>
                        setFormData({ ...formData, leaveType: e.target.value })
                      }
                    >
                      <option value="Casual">Casual Leave</option>
                      <option value="Sick">Sick Leave</option>
                      <option value="Earned">Earned Leave</option>
                      <option value="Maternity">Maternity Leave</option>
                      <option value="Paternity">Paternity Leave</option>
                    </select>
                  </div>

                  {/* Duration Type */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Duration</label>
                    <div className="d-flex gap-4">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="duration"
                          id="fullDay"
                          checked={!formData.halfDay}
                          onChange={() =>
                            setFormData({ ...formData, halfDay: false })
                          }
                        />
                        <label className="form-check-label" htmlFor="fullDay">
                          Full Day
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="duration"
                          id="halfDay"
                          checked={formData.halfDay}
                          onChange={() =>
                            setFormData({
                              ...formData,
                              halfDay: true,
                              to: formData.from,
                            })
                          }
                        />
                        <label className="form-check-label" htmlFor="halfDay">
                          Half Day
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Date Selection */}
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        From Date
                      </label>
                      <input
                        type="date"
                        className={`form-control ${
                          errors.from ? "is-invalid" : ""
                        }`}
                        value={formData.from}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            from: e.target.value,
                            to: formData.halfDay ? e.target.value : formData.to,
                          })
                        }
                      />
                      {errors.from && (
                        <div className="invalid-feedback">{errors.from}</div>
                      )}
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">To Date</label>
                      <input
                        type="date"
                        className={`form-control ${
                          errors.to ? "is-invalid" : ""
                        } ${formData.halfDay ? "bg-light" : ""}`}
                        value={formData.to}
                        onChange={(e) =>
                          setFormData({ ...formData, to: e.target.value })
                        }
                        disabled={formData.halfDay}
                      />
                      {errors.to && (
                        <div className="invalid-feedback">{errors.to}</div>
                      )}
                    </div>
                  </div>

                  {/* Days Display */}
                  {formData.from && (formData.to || formData.halfDay) && (
                    <div className="days-display">
                      <small>
                        Total Days:{" "}
                        {calculateDays(
                          formData.from,
                          formData.halfDay ? formData.from : formData.to,
                          formData.halfDay
                        )}
                      </small>
                    </div>
                  )}

                  {/* Apply To */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Apply To</label>
                    <select
                      className="form-select"
                      value={formData.applyTo}
                      onChange={(e) =>
                        setFormData({ ...formData, applyTo: e.target.value })
                      }
                    >
                      <option value="Avinash">Avinash (Team Lead)</option>
                      <option value="Priya">Priya (Manager)</option>
                      <option value="Rohit">Rohit (HR)</option>
                    </select>
                  </div>

                  {/* Reason */}
                  <div className="mb-4">
                    <label className="form-label fw-semibold">Reason</label>
                    <textarea
                      className={`form-control ${
                        errors.reason ? "is-invalid" : ""
                      }`}
                      placeholder="Enter reason for leave"
                      value={formData.reason}
                      onChange={(e) =>
                        setFormData({ ...formData, reason: e.target.value })
                      }
                      maxLength={500}
                      rows={4}
                    />
                    <div className="d-flex justify-content-between mt-1">
                      {errors.reason && (
                        <div className="invalid-feedback d-block">
                          {errors.reason}
                        </div>
                      )}
                      <div className="character-count ms-auto">
                        {formData.reason.length}/500
                      </div>
                    </div>
                  </div>

                  {/* Modal Footer */}
                  <div className="d-flex justify-content-end gap-2 pt-3 border-top">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setShowModal(false)}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleSubmit}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        backgroundColor: "#7f56d9",
                        color: "#fff",
                        padding: "10px 20px",
                        border: "none",
                        borderRadius: "8px",
                        fontSize: "14px",
                        fontWeight: 500,
                        cursor: "pointer",
                        transition: "background-color 0.2s ease",
                      }}
                    >
                      {editingLeave ? "Update" : "Apply"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default LeaveManagement;
