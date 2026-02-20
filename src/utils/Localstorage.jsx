

 const employees = [
  {
    id: 1,
    firstName: "Amit",
    email: "e@e.com",
    password: "123",
    taskStats: {
      total: 4,
      active: 1,
      new: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskNumber: 101,
        title: "Prepare report",
        description: "Prepare monthly sales report",
        taskDate: "2026-02-05",
        category: "Reporting",
        isActive: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskNumber: 102,
        title: "Client meeting",
        description: "Meeting with new client",
        taskDate: "2026-02-07",
        category: "Meeting",
        isActive: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskNumber: 103,
        title: "Update docs",
        description: "Update documentation",
        taskDate: "2026-02-08",
        category: "Documentation",
        isActive: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskNumber: 104,
        title: "Data cleanup",
        description: "Clean old records",
        taskDate: "2026-02-09",
        category: "Maintenance",
        isActive: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 2,
    firstName: "Rohit",
    email: "rohit@example.com",
    password: "123",
    taskStats: {
      total: 4,
      active: 1,
      new: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskNumber: 201,
        title: "Fix bugs",
        description: "Fix UI bugs",
        taskDate: "2026-02-06",
        category: "Development",
        isActive: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskNumber: 202,
        title: "Code review",
        description: "Review team code",
        taskDate: "2026-02-07",
        category: "Review",
        isActive: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskNumber: 203,
        title: "Refactor auth",
        description: "Improve auth logic",
        taskDate: "2026-02-09",
        category: "Refactor",
        isActive: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskNumber: 204,
        title: "Optimize queries",
        description: "Improve DB queries",
        taskDate: "2026-02-10",
        category: "Optimization",
        isActive: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 3,
    firstName: "Neha",
    email: "neha@example.com",
    password: "123",
    taskStats: {
      total: 4,
      active: 1,
      new: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskNumber: 301,
        title: "Design UI",
        description: "Design dashboard UI",
        taskDate: "2026-02-05",
        category: "Design",
        isActive: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskNumber: 302,
        title: "Prototype test",
        description: "Test UI prototype",
        taskDate: "2026-02-06",
        category: "Testing",
        isActive: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskNumber: 303,
        title: "Feedback analysis",
        description: "Analyze feedback",
        taskDate: "2026-02-07",
        category: "Analysis",
        isActive: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskNumber: 304,
        title: "UI revisions",
        description: "Apply UI fixes",
        taskDate: "2026-02-08",
        category: "Design",
        isActive: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 4,
    firstName: "Vikas",
    email: "vikas@example.com",
    password: "123",
    taskStats: {
      total: 4,
      active: 1,
      new: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskNumber: 401,
        title: "Deploy app",
        description: "Deploy to production",
        taskDate: "2026-02-06",
        category: "Deployment",
        isActive: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskNumber: 402,
        title: "Monitor server",
        description: "Monitor server health",
        taskDate: "2026-02-07",
        category: "Maintenance",
        isActive: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskNumber: 403,
        title: "Backup setup",
        description: "Setup backups",
        taskDate: "2026-02-08",
        category: "Security",
        isActive: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskNumber: 404,
        title: "Security audit",
        description: "Perform security audit",
        taskDate: "2026-02-09",
        category: "Security",
        isActive: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  }
];


 

const admin = [{
    "id": 1,
    "firstName": "Anurag",
    "email": "admin@me.com",
    "password": "123"
  }
]

export const setlocalstorage = () => {
    localStorage.setItem("employees", JSON.stringify(employees));
    localStorage.setItem("admin", JSON.stringify(admin));
}

export const getlocalstorage = () => {
    const employeesData = JSON.parse(localStorage.getItem("employees")) || [];
    const adminData = JSON.parse(localStorage.getItem("admin")) || [];
    
    return { employeesData, adminData };
}
