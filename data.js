/**
 * Portfolio Data Configuration for Krishna Sharma
 * Updated according to the latest Resume:
 * Web Developer | Python & Data Analysis | Machine Learning | FastAPI
 */

const PORTFOLIO_DATA = {
  personal: {
    name: "Krishna Sharma",
    headline: "Web Developer | Python & Data Analysis | Machine Learning | FastAPI",
    subheadline: "Building Scalable Full-Stack Applications, Machine Learning Pipelines & High-Performance REST APIs",
    email: "mr.krishnasharma45@gmail.com",
    location: "Indore, India",
    availability: "Available for Full-time Roles & Engineering Opportunities",
    profileImage: "profile.jpg",
    socials: {
      github: "https://github.com/Krishnasharma11",
      linkedin: "https://www.linkedin.com/in/krishnasharm",
      leetcode: "https://leetcode.com/krishnasharma",
      emailLink: "mailto:mr.krishnasharma45@gmail.com"
    },
    bio: "Recent B.Tech (Information Technology) graduate with hands-on experience in web development (MERN stack) and a growing focus on Python, data analysis, machine learning, and FastAPI. Skilled at building efficient, scalable applications and comfortable working across the full stack, from data pipelines to user-facing interfaces."
  },

  stats: [
    { value: "5", label: "Core Projects", sub: "ML, Data & Full-Stack" },
    { value: "4", label: "Industry Certifications", sub: "AWS, Red Hat, MERN, C++" },
    { value: "81%", label: "Higher Secondary", sub: "MP Board PCM Merit" },
    { value: "2026", label: "B.Tech Graduate", sub: "Chameli Devi Institutions" }
  ],

  copilotQA: [
    {
      keywords: ["who", "about", "krishna", "background", "summary", "profile", "objective"],
      title: "About Krishna Sharma",
      response: "Krishna Sharma is a Web Developer and B.Tech Information Technology graduate from Indore, India. He has hands-on experience in full-stack web development (MERN stack) and specialized expertise in Python, data analysis, machine learning (Scikit-learn), and FastAPI REST architectures."
    },
    {
      keywords: ["ml", "machine learning", "student", "predictor", "prediction", "model"],
      title: "Student Performance Predictor Project",
      response: "A machine learning project built with Python, Scikit-learn, and Pandas. Krishna cleaned and preprocessed sample student telemetry, trained and benchmarked regression and classification models to forecast exam performance from study habits and attendance, and evaluated models using accuracy, precision, and recall alongside Matplotlib visualizations."
    },
    {
      keywords: ["sales", "dashboard", "retail", "eda", "visualization", "data analysis"],
      title: "Sales Data Dashboard Project",
      response: "A self-driven data analysis project using Python, Pandas, NumPy, and Matplotlib/Seaborn. Krishna conducted exploratory data analysis (EDA), data cleaning, and aggregation on retail datasets, producing trend lines and category breakdowns to communicate actionable insights."
    },
    {
      keywords: ["fastapi", "api", "backend", "task manager", "rest", "swagger"],
      title: "Task Manager REST API",
      response: "A backend service built with FastAPI, Python, SQLAlchemy, and Pydantic. It features full CRUD endpoints, request validation, database persistence, secure JWT-based authentication, and auto-generated interactive OpenAPI/Swagger docs for testing."
    },
    {
      keywords: ["mern", "cakerunner", "leetcode", "react", "full stack", "web developer"],
      title: "Full-Stack Web Development Projects",
      response: "Krishna has built two major full-stack web applications: 1) LeetCode Clone (MERN stack) with real-time code submission, admin problem management, and API rate-limiting; 2) Cakerunner (JavaScript/Canvas), an interactive cake builder e-commerce platform with map integration and UPI payments."
    },
    {
      keywords: ["experience", "work", "job", "internship", "epsilon"],
      title: "Professional Experience",
      response: "MERN Stack Development Intern at Epsilon Pvt. Ltd. (2025): Completed hands-on development building full-stack web applications with MongoDB, Express.js, React.js, and Node.js. Delivered end-to-end features from REST APIs to responsive UI components, actively participating in debugging, code reviews, and deployment workflows."
    },
    {
      keywords: ["skills", "tech stack", "languages", "tools", "python", "c++"],
      title: "Technical Skills Overview",
      response: "Languages: Python, C, C++. Python & Data: Data Analysis, Machine Learning, Pandas, NumPy, Scikit-learn, Matplotlib. Backend: FastAPI, REST API Design, Node.js, Express.js. Web: MERN Stack (MongoDB, Express, React, Node). Fundamentals: DSA, Computer Networks, OS. Tools: Git, GitHub, PyCharm, VS Code."
    },
    {
      keywords: ["certifications", "certificates", "aws", "red hat", "openshift", "universal informatics"],
      title: "Industry Certifications",
      response: "1) AWS Cloud Computing Academy Certificate (2025) — EC2, S3, Lambda, RDS, and cloud security; 2) C++ Programming Certificate from Universal Informatics (2025) — OOP, DSA, and STL; 3) MERN Stack Development Training from Epsilon Institute (2025); 4) Introduction to OpenShift Applications by Red Hat Enterprise (2025) — Linux admin, CLI scripting, firewalls, and SELinux."
    },
    {
      keywords: ["contact", "email", "linkedin", "hire", "reach"],
      title: "Connect with Krishna",
      response: "Krishna is located in Indore, India and can be reached directly via email at mr.krishnasharma45@gmail.com, or through his verified LinkedIn profile at linkedin.com/in/krishnasharm."
    }
  ],

  projects: [
    {
      id: "student-predictor",
      title: "Student Performance Predictor",
      category: "ml",
      badge: "Machine Learning · Python",
      year: "2026",
      summary: "Predicts student exam performance from study habits and attendance data using comparative regression and classification models.",
      tags: ["Machine Learning", "Python", "Scikit-learn", "Pandas", "Matplotlib"],
      metrics: "Evaluated models using accuracy, precision, and recall with visual confusion matrices.",
      description: "A machine learning project that predicts student exam performance from study habits and attendance data. Cleaned and preprocessed sample datasets using Pandas, then trained and compared regression and classification models with Scikit-learn. Evaluated models using accuracy, precision/recall, and visualized results with Matplotlib.",
      highlights: [
        "A practice ML project that predicts student exam performance from study habits and attendance data.",
        "Cleaned and preprocessed a sample dataset using Pandas, then trained and compared regression and classification models with Scikit-learn.",
        "Evaluated models using accuracy, precision/recall, and visualized results with Matplotlib."
      ],
      codeUrl: "https://github.com/Krishnasharma11/student-performance-predictor",
      demoUrl: "https://github.com/Krishnasharma11/student-performance-predictor"
    },
    {
      id: "sales-dashboard",
      title: "Sales Data Dashboard",
      category: "data",
      badge: "Data Analysis · EDA",
      year: "2026",
      summary: "Exploratory data analysis project exploring retail sales datasets to surface trends, category breakdowns, and actionable insights.",
      tags: ["Data Analysis", "Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
      metrics: "Surfaced actionable seasonal demand trends and category-level margin breakdowns.",
      description: "A self-driven data analysis project exploring a sample retail sales dataset to surface trends and insights. Performed data cleaning, aggregation, and exploratory analysis using Pandas and NumPy. Built visual summaries (trend lines, category breakdowns) with Matplotlib and Seaborn to practice communicating insights to stakeholders.",
      highlights: [
        "A self-driven data analysis project exploring a sample retail sales dataset to surface trends and insights.",
        "Performed data cleaning, aggregation, and exploratory analysis using Pandas and NumPy.",
        "Built visual summaries (trend lines, category breakdowns) with Matplotlib/Seaborn to practice communicating insights."
      ],
      codeUrl: "https://github.com/Krishnasharma11/sales-data-dashboard",
      demoUrl: "#analytics-playground"
    },
    {
      id: "task-manager-api",
      title: "Task Manager REST API",
      category: "backend",
      badge: "FastAPI · Backend",
      year: "2026",
      summary: "Task-management backend implementing asynchronous REST endpoints, JWT authentication, and interactive OpenAPI testing documentation.",
      tags: ["FastAPI", "Python", "SQLAlchemy", "REST", "Pydantic", "JWT"],
      metrics: "Strict request validation and interactive Swagger/OpenAPI documentation.",
      description: "A practice backend project implementing a task-management REST API using FastAPI. Designed CRUD endpoints with request validation via Pydantic and persisted data using SQLAlchemy. Added JWT-based authentication and interactive API docs (Swagger/OpenAPI) for seamless endpoint testing.",
      highlights: [
        "A practice backend project implementing a task-management REST API using FastAPI.",
        "Designed CRUD endpoints with request validation via Pydantic and persisted data using SQLAlchemy.",
        "Added JWT-based authentication and interactive API docs (Swagger/OpenAPI) for testing."
      ],
      codeUrl: "https://github.com/Krishnasharma11/task-manager-fastapi",
      demoUrl: "https://github.com/Krishnasharma11/task-manager-fastapi"
    },
    {
      id: "cakerunner",
      title: "Cakerunner Custom Cake Platform",
      category: "web",
      badge: "Web Development",
      year: "2025",
      summary: "Sleek, responsive e-commerce website for designing and ordering custom cakes online, featuring an interactive cake builder.",
      tags: ["JavaScript", "HTML5/CSS3", "Interactive Builder", "Maps API", "PhonePe/Paytm"],
      metrics: "Fully mobile-optimized with smooth performance across desktop, tablet, and mobile.",
      description: "A sleek, responsive website for designing and ordering custom cakes online, featuring an interactive cake builder and e-commerce-ready functionality. Fully mobile-optimized with smooth performance across desktop, tablet, and mobile. Embedded map and contact form for order requests, with optional PhonePe/Paytm payment gateway support.",
      highlights: [
        "A sleek, responsive website for designing and ordering custom cakes online, featuring an interactive cake builder and e-commerce-ready functionality.",
        "Fully mobile-optimized with smooth performance across desktop, tablet, and mobile.",
        "Embedded map and contact form for order requests, with optional PhonePe/Paytm payment gateway support."
      ],
      codeUrl: "https://github.com/Krishnasharma11/cakerunner",
      demoUrl: "https://github.com/Krishnasharma11/cakerunner"
    },
    {
      id: "leetcode-clone",
      title: "LeetCode Algorithmic Clone",
      category: "web",
      badge: "MERN Stack",
      year: "2025",
      summary: "Full-featured coding challenge platform where users solve algorithmic problems in real time, submit code, and track progress.",
      tags: ["MERN Stack", "MongoDB", "Express.js", "React.js", "Node.js", "Rate Limiting"],
      metrics: "Rate-limited API endpoints protecting code evaluation from execution spam.",
      description: "A full-featured coding challenge platform inspired by LeetCode, where users can solve problems in real time, submit code, and track progress. Built an admin panel to add/edit coding problems, test cases, and difficulty levels. Implemented backend rate limiting and validation to protect the API.",
      highlights: [
        "A full-featured coding challenge platform inspired by LeetCode, where users can solve problems in real time, submit code, and track progress.",
        "Built an admin panel to add/edit coding problems, test cases, and difficulty levels.",
        "Implemented backend rate limiting and validation to protect the API."
      ],
      codeUrl: "https://github.com/Krishnasharma11/leetcode-clone-mern",
      demoUrl: "https://github.com/Krishnasharma11/leetcode-clone-mern"
    }
  ],

  experience: [
    {
      role: "MERN Stack Development Intern",
      company: "Epsilon Pvt. Ltd.",
      period: "2025",
      type: "Internship · Full-Stack Web Development",
      location: "India",
      highlights: [
        "Completed a hands-on internship building full-stack web applications using MongoDB, Express.js, React.js, and Node.js.",
        "Worked on end-to-end feature development, from REST API design to responsive front-end components.",
        "Collaborated with the team on debugging, code reviews, and deployment workflows."
      ],
      skills: ["MongoDB", "Express.js", "React.js", "Node.js", "REST API Design", "Code Reviews", "Deployment Workflows"]
    }
  ],

  skillsData: [
    {
      category: "Programming Languages",
      icon: "code",
      skills: [
        { name: "Python", level: "Proficient" },
        { name: "C", level: "Proficient" },
        { name: "C++ (OOP & STL)", level: "Proficient" }
      ]
    },
    {
      category: "Python & Data",
      icon: "pie-chart",
      skills: [
        { name: "Data Analysis", level: "Proficient" },
        { name: "Machine Learning", level: "Proficient" },
        { name: "Pandas", level: "Proficient" },
        { name: "NumPy", level: "Proficient" },
        { name: "Scikit-learn", level: "Proficient" },
        { name: "Matplotlib", level: "Proficient" }
      ]
    },
    {
      category: "Backend & APIs",
      icon: "cpu",
      skills: [
        { name: "FastAPI", level: "Proficient" },
        { name: "REST API Design", level: "Proficient" },
        { name: "Node.js", level: "Proficient" },
        { name: "Express.js", level: "Proficient" }
      ]
    },
    {
      category: "Web Development",
      icon: "layers",
      skills: [
        { name: "MERN Stack", level: "Proficient" },
        { name: "React.js", level: "Proficient" },
        { name: "MongoDB", level: "Proficient" },
        { name: "Responsive UI", level: "Proficient" }
      ]
    },
    {
      category: "Computer Fundamentals",
      icon: "workflow",
      skills: [
        { name: "Data Structures & Algorithms", level: "Core" },
        { name: "Computer Networks", level: "Core" },
        { name: "Operating Systems", level: "Core" }
      ]
    },
    {
      category: "Platforms & Tools",
      icon: "terminal",
      skills: [
        { name: "Git & GitHub", level: "Advanced" },
        { name: "Visual Studio Code", level: "Advanced" },
        { name: "PyCharm", level: "Advanced" }
      ]
    }
  ],

  certifications: [
    {
      name: "AWS Cloud Computing Academy Certificate",
      issuer: "AWS",
      year: "2025",
      icon: "cloud",
      color: "from-amber-500/20 to-orange-500/10",
      border: "border-amber-500/30",
      bulletPoints: [
        "Understood core AWS services — EC2, S3, Lambda, and RDS.",
        "Hands-on with cloud infrastructure — deployed scalable, secure web applications on AWS.",
        "Learned best practices for cloud security, networking, and resource management."
      ]
    },
    {
      name: "C++ Programming Certificate",
      issuer: "Universal Informatics",
      year: "2025",
      icon: "terminal",
      color: "from-indigo-500/20 to-purple-500/10",
      border: "border-indigo-500/30",
      bulletPoints: [
        "Mastered C++ fundamentals — variables, loops, functions, and OOP (classes, inheritance, polymorphism).",
        "Built algorithmic thinking skills through problem-solving, recursion, and data structures.",
        "Gained experience with the STL — vectors, maps, stacks, and queues."
      ]
    },
    {
      name: "MERN Stack Development Training",
      issuer: "Epsilon Institute",
      year: "2025",
      icon: "code",
      color: "from-cyan-500/20 to-blue-500/10",
      border: "border-cyan-500/30",
      bulletPoints: [
        "Completed training with proficiency in MongoDB, Express.js, React.js, and Node.js.",
        "Full-stack web application development and component lifecycle management."
      ]
    },
    {
      name: "Introduction to OpenShift Applications",
      issuer: "Red Hat Enterprise",
      year: "2025",
      icon: "layers",
      color: "from-red-500/20 to-rose-500/10",
      border: "border-red-500/30",
      bulletPoints: [
        "Learned Linux system administration — file systems, permissions, users, and processes.",
        "Worked with the CLI — managing services, installing packages, and writing shell scripts.",
        "Configured and secured servers using firewalls, SSH, and SELinux policies."
      ]
    }
  ],

  education: [
    {
      degree: "Bachelor of Technology — Information Technology",
      institution: "Chameli Devi Group of Institutions, India",
      period: "2022 – 2026",
      location: "India",
      status: "Graduating Class of 2026",
      coursework: [
        "Database Management Systems",
        "Computer Networks",
        "Object-Oriented Programming",
        "Compiler Design"
      ]
    },
    {
      degree: "Higher Secondary Education — Madhya Pradesh Board",
      institution: "New Talent Public Higher Secondary School",
      period: "2022",
      location: "Madhya Pradesh, India",
      status: "Scored 81%",
      coursework: ["Physics", "Chemistry", "Mathematics — 81%"]
    }
  ]
};
