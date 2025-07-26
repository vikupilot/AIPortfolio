// Mock data for Vivek Kumar Kushwaha's Portfolio
export const mockData = {
  personal: {
    name: "Vivek Kumar Kushwaha",
    title: "Senior Software Engineer",
    subtitle: "DSA | System Design | TDD Practitioner | Spring Boot | React.js | DevOps Tools",
    location: "Bengaluru, Karnataka, India",
    linkedin: "https://www.linkedin.com/in/vikupilot",
    email: "vivek.kushwaha@example.com",
    phone: "+91 9876543210",
    about: "I'm a full-stack web developer with more than five years of experience creating dynamic and responsive web applications. My expertise lies in developing robust and scalable applications using technologies like Java Spring Boot, JavaScript, HTML, CSS, Node.js, and React."
  },
  
  experience: [
    {
      id: 1,
      position: "Senior Software Engineer",
      company: "Ferguson GCC",
      duration: "May 2024 – Present",
      location: "Bengaluru (Hybrid)",
      type: "Full-time",
      skills: ["Spring Boot", "Redux", "Microservices", "System Design"],
      description: [
        "Leading development of scalable microservices architecture",
        "Implementing advanced Spring Boot applications with high performance",
        "Mentoring junior developers on best practices and design patterns"
      ]
    },
    {
      id: 2,
      position: "Software Engineer II",
      company: "Allstate India",
      duration: "Sep 2021 – May 2024",
      location: "Bengaluru (Hybrid)",
      type: "Full-time",
      skills: ["Spring Boot", "Jenkins", "Redis", "Duck Creek", "System Integration"],
      description: [
        "Created a central entry for Duck Creek requests",
        "Managed complex data transformations and integrations",
        "Used Redis for intelligent routing and caching solutions",
        "Collaborated cross-functionally with multiple teams"
      ]
    },
    {
      id: 3,
      position: "Full Stack Engineer",
      company: "Tata Consultancy Services",
      duration: "Jul 2020 – Sep 2021",
      location: "Bengaluru",
      type: "Full-time",
      skills: ["Spring Boot", "Jenkins", "React.js", "Full Stack Development"],
      description: [
        "Developed end-to-end web applications using modern technologies",
        "Implemented CI/CD pipelines using Jenkins",
        "Built responsive frontend interfaces with React.js"
      ]
    },
    {
      id: 4,
      position: "Boomi Developer",
      company: "Tata Consultancy Services",
      duration: "Oct 2019 – Jul 2020",
      location: "Bengaluru",
      type: "Full-time",
      skills: ["Databases", "SOAP", "Agile", "Integration"],
      description: [
        "Developed integration solutions using Dell Boomi platform",
        "Worked with SOAP web services and database integrations",
        "Followed Agile methodologies for project delivery"
      ]
    },
    {
      id: 5,
      position: "System Engineer Trainee",
      company: "TCS",
      duration: "Aug 2019 – Oct 2019",
      location: "Bengaluru",
      type: "Trainee",
      skills: ["Databases", "Agile", "SOAP"],
      description: [
        "Completed comprehensive training program",
        "Learned database management and web services",
        "Participated in Agile development practices"
      ]
    }
  ],

  skills: {
    technical: [
      { name: "Java", level: 95, category: "Backend" },
      { name: "Spring Boot", level: 90, category: "Backend" },
      { name: "React.js", level: 85, category: "Frontend" },
      { name: "JavaScript", level: 88, category: "Frontend" },
      { name: "Node.js", level: 80, category: "Backend" },
      { name: "HTML/CSS", level: 85, category: "Frontend" },
      { name: "System Design", level: 80, category: "Architecture" },
      { name: "DSA", level: 85, category: "Fundamentals" },
      { name: "TDD", level: 78, category: "Testing" },
      { name: "Redis", level: 75, category: "Database" },
      { name: "Jenkins", level: 70, category: "DevOps" },
      { name: "Docker", level: 65, category: "DevOps" }
    ],
    concepts: ["Data Structures & Algorithms", "System Design", "Test Driven Development", "Microservices", "API Integration", "Agile Methodologies"]
  },

  projects: [
    {
      id: 1,
      title: "Hand Written Text Recognition",
      description: "Built an offline handwritten text recognition system using PyTesseract for accurate text extraction from handwritten documents.",
      tech: ["Python", "PyTesseract", "OpenCV", "Machine Learning"],
      duration: "Jan 2019 – May 2019",
      institution: "Techno India Institute of Technology",
      type: "Academic Project",
      features: [
        "Offline text recognition capability",
        "High accuracy text extraction",
        "Support for multiple handwriting styles"
      ]
    },
    {
      id: 2,
      title: "Enterprise ERP System",
      description: "Developed backend components for an Enterprise Resource Planning system during internship at Xelpmoc Design & Tech Limited.",
      tech: ["Java", "Spring Boot", "MySQL", "REST APIs"],
      duration: "Dec 2018 – May 2019",
      institution: "Xelpmoc Design & Tech Limited",
      type: "Internship Project",
      features: [
        "Scalable backend architecture",
        "RESTful API development",
        "Database optimization"
      ]
    },
    {
      id: 3,
      title: "Duck Creek Integration Platform",
      description: "Created a central entry point for Duck Creek requests with intelligent routing and transformation capabilities.",
      tech: ["Spring Boot", "Redis", "Duck Creek", "Microservices"],
      duration: "2022 – 2024",
      institution: "Allstate India",
      type: "Professional Project",
      features: [
        "Central request routing",
        "Redis-based caching",
        "Real-time data transformation"
      ]
    }
  ],

  education: [
    {
      id: 1,
      degree: "B.Tech in Information Technology",
      institution: "Techno India Institute of Technology",
      duration: "2015 – 2019",
      location: "Kolkata",
      skills: ["C Programming", "OOP", "Data Structures", "Algorithms", "Database Management"]
    },
    {
      id: 2,
      degree: "Senior Secondary",
      institution: "M.S. College, Mairwa",
      duration: "2012 – 2014",
      location: "Bihar"
    }
  ],

  certifications: [
    {
      id: 1,
      name: "OBD Power Skills Allstar Learner",
      issuer: "Allstate",
      date: "Dec 2022"
    },
    {
      id: 2,
      name: "Collaboration Principles and Process",
      issuer: "LinkedIn",
      date: "Nov 2022"
    }
  ],

  awards: [
    {
      id: 1,
      title: "Team Player Award",
      issuer: "TCS",
      date: "Jan 2021",
      description: "Recognized for outstanding collaboration and team contribution"
    }
  ],

  recommendations: [
    {
      id: 1,
      name: "Pramod Kumar",
      position: "Senior Developer at TCS",
      text: "Vivek was always eager to learn and an essential part of the client team. Hardworking, focused, and ready to work from day one."
    },
    {
      id: 2,
      name: "Deepika Kumari",
      position: "Senior Engineer at Walmart (ex-Oracle & TCS)",
      text: "Dedicated and multi-tasking professional who contributed significantly to our company's growth with efficient solutions."
    }
  ]
};