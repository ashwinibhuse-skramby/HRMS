// types/employee.ts
export interface Employee {
    id: string;
    name: string;
    designation: string;
    department: string;
    type: 'Office' | 'Remote';
    status: 'Permanent' | 'Contract' | 'Temporary';
    avatar: string;
  }
  
  export interface Department {
    name: string;
    totalMembers: number;
    employees: Employee[];
  }
  
  // Sample data
  export const employeesData: Employee[] = [
    {
      id: "345321231",
      name: "Darlene Robertson",
      designation: "Lead UI/UX Designer",
      department: "Design Department",
      type: "Office",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "987890345",
      name: "Floyd Miles",
      designation: "Lead UI/UX Designer",
      department: "Design Department",
      type: "Office",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "453367122",
      name: "Cody Fisher",
      designation: "Sr. UI/UX Designer",
      department: "Design Department",
      type: "Office",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "345321232",
      name: "Dianne Russell",
      designation: "Lead UI/UX Designer",
      department: "Design Department",
      type: "Remote",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "453677881",
      name: "Savannah Nguyen",
      designation: "Sr. UI/UX Designer",
      department: "Design Department",
      type: "Office",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "009918765",
      name: "Jacob Jones",
      designation: "UX Designer",
      department: "Marketing Department",
      type: "Remote",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "238870122",
      name: "Marvin McKinney",
      designation: "UX Designer",
      department: "Design Department",
      type: "Remote",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "124355111",
      name: "Brooklyn Simmons",
      designation: "UI/UX Designer",
      department: "Marketing Department",
      type: "Office",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "435540099",
      name: "Kristin Watson",
      designation: "UI/UX Designer",
      department: "Sales Department",
      type: "Office",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "009812890",
      name: "Kathryn Murphy",
      designation: "UI/UX Designer",
      department: "Sales Department",
      type: "Office",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "671190345",
      name: "Arlene McCoy",
      designation: "UI/UX Designer",
      department: "Design Department",
      type: "Office",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "091233412",
      name: "Devon Lane",
      designation: "UI/UX Designer",
      department: "Design Department",
      type: "Remote",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "345321233",
      name: "Darrell Steward",
      designation: "Sr. Sales Manager",
      department: "Sales Department",
      type: "Office",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "345321234",
      name: "Courtney Henry",
      designation: "BDM",
      department: "Sales Department",
      type: "Office",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "345321235",
      name: "Albert Flores",
      designation: "Sales",
      department: "Sales Department",
      type: "Remote",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "345321236",
      name: "Leslie Alexander",
      designation: "Sr. Project Manager",
      department: "Project Manager Department",
      type: "Office",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "345321237",
      name: "Ronald Richards",
      designation: "Sr. Project Manager",
      department: "Project Manager Department",
      type: "Remote",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "345321238",
      name: "Eleanor Pena",
      designation: "Project Manager",
      department: "Project Manager Department",
      type: "Office",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "345321239",
      name: "Esther Howard",
      designation: "Project Manager",
      department: "Project Manager Department",
      type: "Remote",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "345321240",
      name: "Wade Warren",
      designation: "Sr. Marketing Manager",
      department: "Marketing Department",
      type: "Office",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    },
    {
      id: "345321241",
      name: "Theresa Webb",
      designation: "UI/UX Designer",
      department: "Design Department",
      type: "Remote",
      status: "Permanent",
      avatar: "/api/placeholder/40/40"
    }
  ];
  
  export const getDepartmentData = (): Department[] => {
    const departmentMap = new Map<string, Employee[]>();
    
    employeesData.forEach(employee => {
      if (!departmentMap.has(employee.department)) {
        departmentMap.set(employee.department, []);
      }
      departmentMap.get(employee.department)!.push(employee);
    });
  
    return Array.from(departmentMap.entries()).map(([name, employees]) => ({
      name,
      totalMembers: employees.length,
      employees: employees.slice(0, 5) // Show only first 5 employees in department view
    }));
  };