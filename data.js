/**
 * Portfolio Data Configuration for Krishna Sharma
 * Edit this file to update your personal details, social links, and project information.
 */

const PORTFOLIO_DATA = {
  personal: {
    name: "Krishna Sharma",
    headline: "Technical Business Analyst & Data Analyst",
    subheadline: "Turning Raw Data Into Strategic Business Decisions & Scalable Technical Architecture",
    email: "mr.krishnasharma45@gmail.com",
    location: "Indore, India",
    availability: "Available for Full-time Roles & High-Impact Opportunities",
    socials: {
      github: "https://github.com/Krishnasharma11",
      linkedin: "https://linkedin.com/in/krishnasharma",
      leetcode: "https://leetcode.com/krishnasharma",
      emailLink: "mailto:mr.krishnasharma45@gmail.com"
    },
    bio: "Entry-level Business Analyst and recent B.Tech (Information Technology) graduate with a dual-threat combination: rigorous data analysis (Python, Pandas, EDA, SQL, predictive modeling) alongside hands-on software development experience (REST API design, FastAPI, MERN stack, AWS cloud). Skilled at turning raw data into clear executive insights and translating business needs into high-performance technical solutions."
  },

  stats: [
    { value: "5+", label: "Flagship Projects", sub: "Data & Full-Stack" },
    { value: "4+", label: "Industry Certifications", sub: "AWS, Red Hat, MERN, C++" },
    { value: "81%", label: "Higher Secondary", sub: "MP Board PCM Merit" },
    { value: "2026", label: "B.Tech Graduate", sub: "Chameli Devi Institutions" }
  ],

  copilotQA: [
    {
      keywords: ["who", "about", "krishna", "background", "summary", "profile"],
      title: "About Krishna Sharma",
      response: "Krishna Sharma is a Technical Business Analyst and B.Tech Information Technology graduate from Indore, India. He combines strong business analysis acumen (client counseling, requirement gathering, EDA, reporting) with solid technical engineering (Python, FastAPI, MERN stack, AWS), making him a versatile bridge between business leaders and engineering teams."
    },
    {
      keywords: ["sales", "dashboard", "retail", "eda", "visualization"],
      title: "Sales Data Dashboard Project",
      response: "The Sales Data Dashboard is a retail analytics engine built with Python, Pandas, NumPy, Matplotlib, and Seaborn. Krishna performed deep exploratory data analysis (EDA), multi-dimensional aggregation, customer segmentation, and created executive trend lines to help non-technical stakeholders optimize inventory and identify high-margin sales channels."
    },
    {
      keywords: ["student", "predictor", "machine learning", "ml", "model", "prediction"],
      title: "Student Performance Predictor",
      response: "Using Python, Scikit-learn, and Pandas, Krishna built an end-to-end predictive analytics pipeline that forecasts student exam outcomes based on study habits, attendance trends, and behavioral patterns. He trained and benchmarked regression and classification models, evaluating accuracy, precision, and recall with visual confusion matrices."
    },
    {
      keywords: ["api", "fastapi", "backend", "task manager", "database"],
      title: "FastAPI Task Manager REST API",
      response: "A production-ready REST API built with FastAPI, Python, SQLAlchemy, and Pydantic. It features secure JWT authentication, strict request schema validation, CRUD operations, PostgreSQL/SQLite persistence, and interactive auto-generated Swagger/OpenAPI documentation for developer onboarding."
    },
    {
      keywords: ["mern", "leetcode", "full stack", "react", "cakerunner"],
      title: "Full-Stack Development Projects",
      response: "Krishna has built two major full-stack applications: 1) A LeetCode Clone with real-time code evaluation, admin difficulty moderation, and rate-limited backend security. 2) Cakerunner, an interactive custom cake builder web app featuring geolocation mapping and digital payment integrations."
    },
    {
      keywords: ["experience", "work", "job", "internship", "learning routes", "epsilon"],
      title: "Professional Work Experience",
      response: "1) Business Development Executive at Learning Routes Pvt. Ltd. (07/2026 - 11/2026): Conducted one-on-one executive consultations for MBA/DBA candidates, analyzed client requirements, and guided career advancement. 2) MERN Stack Development Intern at Epsilon Pvt. Ltd. (2025): Collaborated across cross-functional sprints delivering RESTful microservices, React UI components, code reviews, and deployment pipelines."
    },
    {
      keywords: ["skills", "tech stack", "tools", "python", "aws"],
      title: "Core Technical & Analytical Skills",
      response: "Krishna's core skillset covers: Business Analysis (EDA, Requirement Documentation, Trend Analysis, Stakeholder Reporting), Data & Visualization (Python, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn), Backend & APIs (FastAPI, SQLAlchemy, MongoDB, REST design), Cloud (AWS EC2, S3, Lambda, RDS), and Tools (Git, VS Code, Swagger)."
    },
    {
      keywords: ["certifications", "certificates", "aws", "red hat", "training"],
      title: "Professional Certifications",
      response: "Krishna holds 4 recognized certifications: 1) AWS Cloud Computing Academy Certificate (2025), 2) Introduction to OpenShift Applications (Red Hat Enterprise | 2025), 3) MERN Stack Development Training (Epsilon Institute | 2025), 4) C++ Programming Certificate (Universal Informatics | 2025)."
    },
    {
      keywords: ["contact", "hire", "email", "reach", "interview"],
      title: "Connect with Krishna",
      response: "You can reach Krishna directly at mr.krishnasharma45@gmail.com or connect via LinkedIn and GitHub. He is ready for immediate discussions regarding Business Analyst, Data Analyst, and Analytics Engineering positions."
    }
  ],

  projects: [
    {
      id: "sales-dashboard",
      title: "Sales Data Analytics Dashboard",
      category: "data",
      badge: "Flagship Data Project",
      year: "2026",
      summary: "Retail dataset exploratory data analysis (EDA), trend forecasting, and executive reporting engine for strategic decision making.",
      tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "EDA"],
      metrics: "Identified 28% variance in category profitability; Automated monthly reporting workflows.",
      description: "Analyzed an extensive multi-year retail transactions dataset to uncover seasonal demand shifts, margin leakages, and category-level anomalies. Cleaned and preprocessed unstructured data using Pandas and NumPy, then crafted intuitive visual distributions to present findings to non-technical business leaders.",
      highlights: [
        "Automated data cleaning and outlier detection across thousands of transaction records.",
        "Engineered sales velocity, discount elasticity, and customer basket-size metrics.",
        "Produced executive-ready visual trend dashboards translating numerical data into clear commercial insights."
      ],
      codeUrl: "https://github.com/Krishnasharma11/sales-data-dashboard",
      demoUrl: "#analytics-playground"
    },
    {
      id: "student-predictor",
      title: "Student Performance Predictor",
      category: "data",
      badge: "Machine Learning & EDA",
      year: "2026",
      summary: "End-to-end predictive modeling system assessing academic outcomes through study habits, attendance data, and demographic metrics.",
      tags: ["Python", "Scikit-learn", "Pandas", "Matplotlib", "Predictive Modeling"],
      metrics: "Achieved ~89% prediction accuracy across multi-factor student cohort evaluations.",
      description: "Architected an end-to-end data pipeline predicting student performance from behavioral and attendance telemetry. Employed feature engineering to isolate leading indicators of student distress and trained comparative regression and classification algorithms.",
      highlights: [
        "Preprocessed, standardized, and normalized multi-attribute educational datasets.",
        "Trained multiple classification models and benchmarked using Precision, Recall, and F1 scores.",
        "Visualized confusion matrices, decision boundaries, and feature importance rankings."
      ],
      codeUrl: "https://github.com/Krishnasharma11/student-performance-predictor",
      demoUrl: "https://github.com/Krishnasharma11/student-performance-predictor"
    },
    {
      id: "task-manager-api",
      title: "Enterprise Task Manager REST API",
      category: "tech",
      badge: "FastAPI & Microservices",
      year: "2026",
      summary: "High-performance asynchronous REST API with JWT security, relational ORM data persistence, and interactive OpenAPI documentation.",
      tags: ["FastAPI", "Python", "SQLAlchemy", "Pydantic", "JWT Auth", "Swagger"],
      metrics: "Sub-15ms response latency with strict typing and schema validation.",
      description: "Designed a secure and modular task lifecycle API designed for high-concurrency microservices. Built with FastAPI and SQLAlchemy, incorporating comprehensive CRUD capabilities, role-based JWT security, and interactive OpenAPI/Swagger self-documentation.",
      highlights: [
        "Implemented end-to-end JWT token issuance, refresh flows, and bcrypt password hashing.",
        "Built schema validation and custom error serialization with Pydantic.",
        "Created an interactive Swagger/OpenAPI documentation portal for rapid client consumption."
      ],
      codeUrl: "https://github.com/Krishnasharma11/task-manager-fastapi",
      demoUrl: "https://github.com/Krishnasharma11/task-manager-fastapi"
    },
    {
      id: "leetcode-clone",
      title: "LeetCode Algorithmic Platform",
      category: "tech",
      badge: "Full-Stack System",
      year: "2025",
      summary: "Full-stack code execution challenge platform featuring dynamic test execution, rate limiting, and an administrative challenge console.",
      tags: ["MongoDB", "Express.js", "React.js", "Node.js", "Rate Limiting"],
      metrics: "Protected API with Redis/in-memory rate limiting against execution spam.",
      description: "Engineered a responsive developer challenge ecosystem replicating LeetCode's core architecture. Users can browse categorized problems, submit code solutions, track execution times, and inspect test results.",
      highlights: [
        "Developed administrative management portal for CRUD operations on problems, test cases, and difficulty tags.",
        "Implemented rigorous backend request validation and rate limiting to defend API endpoints.",
        "Engineered real-time state management and sleek code editor integration in React."
      ],
      codeUrl: "https://github.com/Krishnasharma11/leetcode-clone-mern",
      demoUrl: "https://github.com/Krishnasharma11/leetcode-clone-mern"
    },
    {
      id: "cakerunner",
      title: "Cakerunner Custom Commerce Portal",
      category: "tech",
      badge: "Interactive Commerce Web",
      year: "2025",
      summary: "Bespoke e-commerce website with interactive custom 3D/canvas cake builder, dynamic map routing, and UPI payment support.",
      tags: ["JavaScript", "HTML5/CSS3", "Interactive Canvas", "Maps API", "UPI Gateway"],
      metrics: "Enhanced order completion with real-time visual custom cake configuration.",
      description: "Built a customer-facing cake ordering web platform featuring a real-time interactive cake builder. Integrated interactive geolocation maps for live local delivery calculations and integrated PhonePe/Paytm payment flows.",
      highlights: [
        "Created an interactive visual cake customizer with live layer, flavor, and topping previews.",
        "Embedded map interfaces and automated quote generators for order fulfillment.",
        "Integrated instant mobile UPI checkout pathways for seamless customer experience."
      ],
      codeUrl: "https://github.com/Krishnasharma11/cakerunner",
      demoUrl: "https://github.com/Krishnasharma11/cakerunner"
    }
  ],

  experience: [
    {
      role: "Business Development Executive (BDE)",
      company: "Learning Routes Pvt. Ltd.",
      period: "07/2026 – 11/2026",
      type: "Full-time / Strategic Consultation",
      location: "India",
      highlights: [
        "Delivered strategic academic & career counseling for MBA and DBA programs to working professionals.",
        "Conducted structured 1-on-1 consultations to systematically assess candidate background, career goals, and constraints before prescribing program roadmaps.",
        "Communicated program details with clarity and followed up systematically with prospects to support high-stakes decision-making."
      ],
      skills: ["Client Consultation", "Needs Assessment", "Strategic Advisory", "Stakeholder Communication"]
    },
    {
      role: "MERN Stack Development Intern",
      company: "Epsilon Pvt. Ltd.",
      period: "2025",
      type: "Internship / Full-Stack Engineering",
      location: "India",
      highlights: [
        "Collaborated with a cross-functional agile team on end-to-end feature delivery, from REST API design to responsive front-end components.",
        "Participated in active debugging, structured code reviews, and deployment workflows, mastering the full software delivery lifecycle.",
        "Built full-stack web applications using MongoDB, Express.js, React.js, and Node.js."
      ],
      skills: ["REST API Design", "React.js", "Node.js", "MongoDB", "Express.js", "Code Reviews", "Deployment Workflows"]
    }
  ],

  skillsData: [
    {
      category: "Business & Analysis",
      icon: "trending-up",
      skills: [
        { name: "Data Analysis", level: "Advanced" },
        { name: "Exploratory Data Analysis (EDA)", level: "Advanced" },
        { name: "Data Cleaning & Preparation", level: "Advanced" },
        { name: "Trend Analysis & Forecasting", level: "Proficient" },
        { name: "Executive Reporting", level: "Advanced" },
        { name: "Insight Communication", level: "Expert" }
      ]
    },
    {
      category: "Data & Visualization",
      icon: "pie-chart",
      skills: [
        { name: "Python", level: "Advanced" },
        { name: "Pandas", level: "Advanced" },
        { name: "NumPy", level: "Advanced" },
        { name: "Matplotlib", level: "Advanced" },
        { name: "Seaborn", level: "Advanced" },
        { name: "Scikit-learn", level: "Proficient" }
      ]
    },
    {
      category: "Technical Understanding",
      icon: "cpu",
      skills: [
        { name: "REST API Design", level: "Advanced" },
        { name: "FastAPI", level: "Proficient" },
        { name: "Database Management Systems (DBMS)", level: "Advanced" },
        { name: "MongoDB", level: "Proficient" },
        { name: "SQLAlchemy", level: "Proficient" },
        { name: "Object-Oriented Programming (OOP)", level: "Advanced" }
      ]
    },
    {
      category: "Requirements & Delivery",
      icon: "workflow",
      skills: [
        { name: "Feature Development", level: "Advanced" },
        { name: "Debugging & QA", level: "Advanced" },
        { name: "Code Reviews", level: "Proficient" },
        { name: "Deployment Workflows", level: "Proficient" },
        { name: "API Documentation (Swagger/OpenAPI)", level: "Expert" },
        { name: "Git & Version Control", level: "Advanced" }
      ]
    },
    {
      category: "Cloud & Fundamentals",
      icon: "cloud",
      skills: [
        { name: "AWS (EC2, S3, Lambda, RDS)", level: "Certified" },
        { name: "Computer Networks", level: "Proficient" },
        { name: "Operating Systems", level: "Proficient" },
        { name: "Data Structures & Algorithms", level: "Proficient" },
        { name: "Red Hat OpenShift", level: "Certified" },
        { name: "Compiler Design", level: "Academic" }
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
      details: "Comprehensive hands-on training in AWS cloud services including EC2 compute, S3 storage, Lambda serverless, and RDS managed databases."
    },
    {
      name: "MERN Stack Development Training",
      issuer: "Epsilon Institute",
      year: "2025",
      icon: "code",
      color: "from-cyan-500/20 to-blue-500/10",
      border: "border-cyan-500/30",
      details: "Full-stack development immersive program covering MongoDB schema design, Express REST microservices, React single-page apps, and Node.js."
    },
    {
      name: "C++ Programming Certificate",
      issuer: "Universal Informatics",
      year: "2025",
      icon: "terminal",
      color: "from-indigo-500/20 to-purple-500/10",
      border: "border-indigo-500/30",
      details: "Core object-oriented programming, data structures, pointer mechanics, and algorithm execution efficiency."
    },
    {
      name: "Introduction to OpenShift Applications",
      issuer: "Red Hat Enterprise",
      year: "2025",
      icon: "layers",
      color: "from-red-500/20 to-rose-500/10",
      border: "border-red-500/30",
      details: "Enterprise containerization, Kubernetes orchestration, OpenShift cluster architectures, and CI/CD pipelines."
    }
  ],

  education: [
    {
      degree: "Bachelor of Technology, Information Technology",
      institution: "Chameli Devi Group of Institutions",
      period: "2022 – 2026",
      location: "Indore, India",
      status: "Graduating Class of 2026",
      coursework: [
        "Database Management Systems",
        "Computer Networks",
        "Object-Oriented Programming",
        "Compiler Design",
        "Data Structures & Algorithms"
      ]
    },
    {
      degree: "Higher Secondary Education (Physics, Chemistry, Mathematics)",
      institution: "New Talent Public Higher Secondary School",
      period: "2022",
      location: "Madhya Pradesh, India",
      status: "Madhya Pradesh Board — 81%",
      coursework: ["Physics", "Chemistry", "Mathematics"]
    }
  ]
};
