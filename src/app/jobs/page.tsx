// components/JobListing.tsx
'use client';
import React, { useState } from 'react';
import styles from './JobListing.module.css';
import SearchBar from '@/components/ui/coustum-search-bar/SearchBar';

interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  salary: number;
  tags: string[];
  status: 'active' | 'inactive' | 'completed';
  type: 'Office' | 'Work from Home';
}

interface NewJobForm {
  title: string;
  department: string;
  location: string;
  salary: string;
  type: 'Office' | 'Work from Home';
}

const JobListing: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [jobs, setJobs] = useState<Job[]>([
    {
      id: '1',
      title: 'UI/UX Designer',
      department: 'Design',
      location: 'California, USA',
      salary: 3600,
      tags: ['Design', 'Full Time', 'Remote'],
      status: 'active',
      type: 'Work from Home'
    },
    {
      id: '2',
      title: 'Sr. UX Researcher',
      department: 'Design',
      location: 'New York, USA',
      salary: 1500,
      tags: ['Design', 'Full Time'],
      status: 'active',
      type: 'Office'
    },
    {
      id: '3',
      title: 'BDM',
      department: 'Sales',
      location: 'New York, USA',
      salary: 1000,
      tags: ['Sales', 'Full Time'],
      status: 'active',
      type: 'Office'
    },
    {
      id: '4',
      title: 'React JS',
      department: 'Developer',
      location: 'California, USA',
      salary: 2000,
      tags: ['Developer', 'Full Time'],
      status: 'active',
      type: 'Work from Home'
    },
    {
      id: '5',
      title: 'Hr Executive',
      department: 'HR',
      location: 'California, USA',
      salary: 3600,
      tags: ['HR', 'Full Time', 'Remote'],
      status: 'inactive',
      type: 'Office'
    },
    {
      id: '6',
      title: 'Python Developer',
      department: 'Developer',
      location: 'New York, USA',
      salary: 1500,
      tags: ['Developer', 'Full Time'],
      status: 'inactive',
      type: 'Work from Home'
    },
    {
      id: '7',
      title: 'UI/UX Designer',
      department: 'Design',
      location: 'California, USA',
      salary: 3600,
      tags: ['Design', 'Full Time', 'Remote'],
      status: 'completed',
      type: 'Work from Home'
    },
    {
      id: '8',
      title: 'Sr. UX Researcher',
      department: 'Design',
      location: 'New York, USA',
      salary: 1500,
      tags: ['Design', 'Full Time'],
      status: 'completed',
      type: 'Office'
    },
    {
      id: '9',
      title: 'BDM',
      department: 'Sales',
      location: 'New York, USA',
      salary: 1000,
      tags: ['Sales', 'Full Time'],
      status: 'completed',
      type: 'Office'
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newJob, setNewJob] = useState<NewJobForm>({
    title: '',
    department: '',
    location: '',
    salary: '',
    type: 'Office'
  });

  // Filter jobs based on search term
  const filteredJobs = jobs.filter(job => {
    const searchLower = searchTerm.toLowerCase();
    return (
      job.title.toLowerCase().includes(searchLower) ||
      job.department.toLowerCase().includes(searchLower) ||
      job.location.toLowerCase().includes(searchLower) ||
      job.tags.some(tag => tag.toLowerCase().includes(searchLower))
    );
  });

  const handleAddJob = () => {
    if (newJob.title && newJob.department && newJob.location && newJob.salary) {
      const job: Job = {
        id: Date.now().toString(),
        title: newJob.title,
        department: newJob.department,
        location: newJob.location,
        salary: parseInt(newJob.salary),
        tags: [newJob.department, 'Full Time', newJob.type === 'Work from Home' ? 'Remote' : ''],
        status: 'active',
        type: newJob.type
      };

      setJobs([job, ...jobs]);
      setNewJob({ title: '', department: '', location: '', salary: '', type: 'Office' });
      setIsModalOpen(false);
    }
  };

  const handleInputChange = (field: keyof NewJobForm, value: string) => {
    setNewJob(prev => ({ ...prev, [field]: value }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#f59e0b';
      case 'inactive': return '#ef4444';
      case 'completed': return '#10b981';
      default: return '#f59e0b';
    }
  };

  const getJobsByStatus = (status: 'active' | 'inactive' | 'completed') => {
    return filteredJobs.filter(job => job.status === status);
  };

  const renderJobCard = (job: Job) => (
    <div key={job.id} className={styles.jobCard}>
      <div className={styles.jobHeader}>
        <div className={styles.jobIcon}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M20 6H16V4C16 2.89 15.11 2 14 2H10C8.89 2 8 2.89 8 4V6H4C2.89 6 2.01 6.89 2.01 8L2 19C2 20.11 2.89 21 4 21H20C21.11 21 22 20.11 22 19V8C22 6.89 21.11 6 20 6ZM10 4H14V6H10V4Z" fill="currentColor" />
          </svg>
        </div>
        <div className={styles.jobInfo}>
          <h3 className={styles.jobTitle}>{job.title}</h3>
          <p className={styles.jobDepartment}>{job.department}</p>
        </div>
      </div>

      <div className={styles.jobTags}>
        {job.tags.filter(tag => tag).map((tag, index) => (
          <span key={index} className={styles.tag}>{tag}</span>
        ))}
      </div>

      <div className={styles.jobFooter}>
        <div className={styles.location}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22S19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9S10.62 6.5 12 6.5S14.5 7.62 14.5 9S13.38 11.5 12 11.5Z" fill="currentColor" />
          </svg>
          {job.location}
        </div>
        <div className={styles.salary}>
          ${job.salary}/Month
        </div>
      </div>
    </div>
  );

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <SearchBar
          placeholder="Search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}   />

        <button
          className={styles.addJobBtn}
          onClick={() => setIsModalOpen(true)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M19 13H13V19H11V13H5V11H11V5H13V11H19V13Z" fill="currentColor" />
          </svg>
          Add New Job
        </button>
      </div>

      <div className={styles.jobColumns}>
        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <div
              className={styles.statusDot}
              style={{ backgroundColor: getStatusColor('active') }}
            ></div>
            <h2>Active Jobs</h2>
          </div>
          <div className={styles.jobList}>
            {getJobsByStatus('active').map(renderJobCard)}
          </div>
        </div>

        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <div
              className={styles.statusDot}
              style={{ backgroundColor: getStatusColor('inactive') }}
            ></div>
            <h2>Inactive Jobs</h2>
          </div>
          <div className={styles.jobList}>
            {getJobsByStatus('inactive').map(renderJobCard)}
          </div>
        </div>

        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <div
              className={styles.statusDot}
              style={{ backgroundColor: getStatusColor('completed') }}
            ></div>
            <h2>Completed Jobs</h2>
          </div>
          <div className={styles.jobList}>
            {getJobsByStatus('completed').map(renderJobCard)}
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsModalOpen(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.modalTitle}>Add New Job</h3>

            <div className={styles.formGroup}>
              <select
                className={styles.input}
                value={newJob.department}
                onChange={(e) => handleInputChange('department', e.target.value)}
              >
                <option value="">Select Department</option>
                <option value="Design">Design</option>
                <option value="Developer">Developer</option>
                <option value="Sales">Sales</option>
                <option value="HR">HR</option>
                <option value="Marketing">Marketing</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <input
                type="text"
                placeholder="Enter Job Title"
                className={styles.input}
                value={newJob.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <select
                className={styles.input}
                value={newJob.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
              >
                <option value="">Select Location</option>
                <option value="California, USA">California, USA</option>
                <option value="New York, USA">New York, USA</option>
                <option value="Texas, USA">Texas, USA</option>
                <option value="Florida, USA">Florida, USA</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <input
                type="number"
                placeholder="Enter Amount"
                className={styles.input}
                value={newJob.salary}
                onChange={(e) => handleInputChange('salary', e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.typeLabel}>Select Type</label>
              <div className={styles.typeOptions}>
                <button
                  type="button"
                  className={`${styles.typeBtn} ${newJob.type === 'Office' ? styles.active : ''}`}
                  onClick={() => handleInputChange('type', 'Office')}
                >
                  Office
                </button>
                <button
                  type="button"
                  className={`${styles.typeBtn} ${newJob.type === 'Work from Home' ? styles.active : ''}`}
                  onClick={() => handleInputChange('type', 'Work from Home')}
                >
                  Work from Home
                </button>
              </div>
            </div>

            <div className={styles.modalActions}>
              <button
                className={styles.cancelBtn}
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </button>
              <button
                className={styles.addBtn}
                onClick={handleAddJob}
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobListing;