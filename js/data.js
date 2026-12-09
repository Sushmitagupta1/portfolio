const PORTFOLIO_DATA = {
  profile: {
    name: "Sushmita Gupta",
    headline: "AI Engineer | Full Stack Developer | Python Developer",
    tagline: "Building AI-powered automation for business and architectural design workflows with Python, Django, React, Revit and Dynamo.",
    availability: "Open to Work",
    location: "Kolkata, West Bengal, India",
    email: "guptasushmita166@gmail.com",
    phone: "+91 7003033902",
    github: "https://github.com/Sushmitagupta1",
    linkedin: "https://www.linkedin.com/in/susmita-gupta-07b693249",
    photo: "photo.jpeg",
    photoFallback: "https://avatars.githubusercontent.com/u/178362519?v=4"
  },
  stats: [
    { label: "Years Experience", value: "1+" },
    { label: "Projects Built", value: "18" },
    { label: "Technologies", value: "35+" }
  ],
  about: [
    "AI Engineer and Full Stack Developer with hands-on experience in AI-powered business automation, ERP/HRMS solutions, payroll systems, inventory management, computer vision, and full-stack web development.",
    "Skilled in Python, Django, Next.js, React, ERPNext, Frappe Framework, REST APIs, Docker, databases, and modern web technologies. Experienced in developing scalable business applications, intelligent automation solutions, and enterprise systems.",
    "Working with Autodesk Revit and AutoCAD, I build AI-assisted workflows for architectural planning, drafting and BIM processes — creating Python scripts and Dynamo workflows that automate design and documentation tasks and integrate Claude AI into architecture workflows. I also build AI products end to end, including Eye Site for construction-site monitoring, the Global Healthspace Studio website and AI Engineering OS, an autonomous software-engineering agent."
  ],
  skills: [
    { category: "Programming Languages", items: ["Python", "Java", "JavaScript", "TypeScript", "SQL"] },
    { category: "Frontend", items: ["HTML", "CSS", "React.js", "Next.js", "Vite", "Tailwind CSS", "Responsive Web Design"] },
    { category: "Backend", items: ["Django", "Django REST Framework", "FastAPI", "ERPNext", "Frappe Framework", "Node.js", "REST APIs"] },
    { category: "Databases", items: ["PostgreSQL", "MariaDB", "MongoDB", "MySQL", "SQLite"] },
    { category: "Data Science & AI", items: ["Pandas", "NumPy", "OpenCV", "Scikit-Learn", "Matplotlib", "Seaborn", "Gemini API", "OpenAI Whisper", "Claude AI", "Claude Vision", "Ollama", "GPT-6 Astra"] },
    { category: "BIM & Design Automation", items: ["Autodesk Revit", "AutoCAD", "Dynamo", "Python Scripting", "Building Information Modeling (BIM)", "Architectural Documentation Workflows", "Revitpy", "Blender"] },
    { category: "Reporting & Automation", items: ["OpenPyXL", "ReportLab", "Excel Automation", "PDF Generation", "QR & Barcode Generation"] },
    { category: "Tools & Platforms", items: ["Git", "GitHub", "Docker", "VS Code", "Power BI", "Google Apps Script"] },
    { category: "Core Concepts", items: ["Data Structures", "OOP", "DBMS", "Computer Networks", "Business Process Automation"] },
    { category: "Soft Skills", items: ["Problem Solving", "Communication", "Team Collaboration", "Adaptability", "Time Management", "Analytical Thinking"] }
  ],
  experience: [
    {
      role: "AI Engineer",
      company: "Global Healthspace Studio Private Limited",
      period: "September 2026 - Present",
      location: "Ahmedabad",
      points: [
        "Develop AI-driven solutions for architectural design, drafting and building documentation workflows.",
        "Create Python scripts and Dynamo workflows that automate repetitive modeling, documentation and BIM tasks, reducing manual work across projects.",
        "Integrate Claude AI with Revit and design workflows to support automation, design generation and day-to-day productivity.",
        "Built Eye Site, a multi-camera AI construction-site monitoring platform (Next.js, TypeScript, Python/FFmpeg, Claude Vision, SQLite) that turns site footage into worker-activity and safety-hazard reports, clip archives and Plan vs Actual progress tracking.",
        "Designed and shipped the Global Healthspace Studio website (globalhealthspaces.com) — a responsive multi-page site with a shared design system, scroll-reveal motion, SEO/Open Graph metadata, structured data and an accessible enquiry form.",
        "Built AI Engineering OS, an autonomous AI software-engineering agent (Python, MCP, tree-sitter, Docker, pytest) with worker, code-index and toolbox servers that plans, codes, tests, self-reviews and learns — using sandboxed verification, review-before-apply rollback and tiered model routing to keep costs low."
      ],
      skillsUsed: ["Revit", "AutoCAD", "Dynamo", "Python", "Claude AI", "Next.js", "TypeScript", "SQLite", "MCP", "BIM", "Blender", "GPT 6 Astra"]
    },
    {
      role: "AI Engineer & Software Developer",
      company: "Upper Crust",
      period: "May 2026 - August 2026",
      location: "Ahmedabad",
      points: [
        "Developed and implemented AI-powered business automation solutions to streamline HR, payroll, and operational workflows.",
        "Built AI-driven review aggregation and reputation management platform for multi-location restaurant brands, automating sentiment tracking and response workflows.",
        "Customized and maintained ERPNext-based ERP and HRMS systems, improving employee management and business processes.",
        "Designed and deployed full-stack web applications and business websites using React, FastAPI, and Django.",
        "Automated payroll processing, salary slip generation, attendance tracking, and employee record management.",
        "Designed and integrated REST APIs for seamless communication between business applications.",
        "Developed inventory management and reporting systems to improve stock monitoring and operational efficiency.",
        "Managed Docker-based deployments, server configurations, and application maintenance.",
        "Collaborated with management teams to analyze business requirements and deliver technology-driven solutions."
      ],
      skillsUsed: ["Python", "AI/ML", "ERPNext", "Frappe Framework", "Docker", "REST APIs", "MySQL/MariaDB", "JavaScript", "HTML", "CSS", "Git", "GitHub", "Business Automation", "HRMS", "Payroll Systems", "Inventory Management"]
    },
    {
      role: "Full Stack Web Development using Python & Django",
      company: "Ardent Computech Pvt. Ltd.",
      period: "Nov 2025 - April 2026",
      location: "Internship",
      points: [
        "Completed structured training in Python, Django, REST APIs, database integration, and full-stack web application development.",
        "Developed web applications using the Django framework integrated with relational databases.",
        "Worked on backend logic implementation, debugging, authentication, and application deployment concepts.",
        "Gained professional experience in real-world software development workflows, version control (Git/GitHub), and collaborative project practices.",
        "Participated in hands-on professional assignments bridging academic learning with industry-level development practices."
      ],
      skillsUsed: ["Python", "Django", "REST APIs", "Databases", "Git", "GitHub"]
    }
  ],
  featuredProjects: [
    {
      name: "Eye Site — AI Construction Site Monitoring",
      tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Python", "FFmpeg", "SQLite", "Claude Vision"],
      description: "Multi-camera AI construction-site monitor that ingests clips with Python/FFmpeg, analyses frames with Claude Vision for worker activity and safety hazards, and presents a live camera grid, clip archive and Plan vs Actual Gantt. Runs locally with a mock fallback so the full workflow works without a camera or API key.",
      github: "https://github.com/Sushmitagupta1/Eye-Site-AI-Construction-Site-Monitoring"
    },
    {
      name: "Nyayadoot — AI Gujarati Legal Translation & Verification Platform",
      tech: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS 4", "Ollama", "PDF/DOCX", "Vitest"],
      description: "Gujarati-to-English legal translation platform built on the idea that a fluent document is not a correct one. It enforces 1:1 segment alignment, preserves amounts, dates, section references and party names, applies glossary-driven terminology checks, then adds a semantic judge pass and an exportable fidelity report for human certification — fully on-premise with Ollama.",
      github: "https://github.com/Sushmitagupta1/Ai-verified-legal-translator"
    },
    {
      name: "Global Healthspace Studio — Healthcare Architecture Website",
      tech: ["HTML5", "CSS3", "Vanilla JavaScript", "SEO", "Responsive Design"],
      description: "Designed and shipped the live marketing website for Global Healthspace Studio, a healthcare architecture and planning practice. Multi-page responsive build with a shared design system, scroll-reveal motion, SEO/Open Graph metadata, structured data and an accessible enquiry form; hand-built HTML, CSS and JavaScript with no framework or build step.",
      github: "https://github.com/Sushmitagupta1/global-healthspace-website-",
      live: "https://globalhealthspaces.com/"
    },
    {
      name: "AI Engineering OS — Autonomous AI Software-Engineering Agent",
      tech: ["Python 3.11+", "MCP (Model Context Protocol)", "tree-sitter", "SQLite", "Docker", "pytest", "opencode CLI"],
      description: "Autonomous AI software-engineering agent built as three MCP servers (freeworker, repoindex, toolbox) that plans tasks, writes and debugs code, runs tests in a sandbox, reviews its own diff and learns from each run. Uses a tiered cost policy, review-before-apply with rollback, durable memory and an eval suite with metrics.",
      github: "https://github.com/Sushmitagupta1/ai-engineering-os"
    },
    {
      name: "AI Skincare WhatsApp Assistant — AI-Powered Customer Support & Sales Bot",
      tech: ["Python", "FastAPI", "Node.js", "TypeScript", "Baileys", "Docker", "REST APIs", "CSV", "pytest"],
      description: "AI-powered WhatsApp skincare assistant that analyses skin type and concerns, recommends products, answers FAQs and handles ordering, with customer profiling, human handoff and Docker deployment.",
      github: "https://github.com/Sushmitagupta1/ai-skincare-whatsapp-assistant-bot"
    },
    {
      name: "Revly — AI-Powered Review & Reputation Management Platform",
      tech: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "FastAPI", "SQLAlchemy", "PostgreSQL", "Docker"],
      description: "Full-stack SaaS dashboard that unifies reviews from Google Business, Zomato, Swiggy, Reelo, Magicpin and TripAdvisor for multi-location restaurant brands, with sentiment trends, NPS gauges, ratings distribution, location leaderboards, AI reply generation and an Ask Revly assistant.",
      github: "https://github.com/Sushmitagupta1/Revly-an-social-media-review-and-reputation-managament-app"
    },
    {
      name: "Shagun Catering ERP / CRM",
      tech: ["React 19", "TypeScript", "FastAPI", "PostgreSQL 16", "Docker", "Google Gemini 2.0"],
      description: "Role-based catering ERP covering the full event lifecycle across 7 dashboards — Admin, Sales, Menu Planner, Presentation, Operations, Kitchen and Warehouse — with Gemini-powered menu generation, cost estimation and natural-language reports behind a 27-endpoint JWT-secured API.",
      github: "https://github.com/Sushmitagupta1/Shagun-CRM-ERP"
    },
    {
      name: "Shagun Catering Website",
      tech: ["HTML5", "CSS3", "Vanilla JavaScript"],
      description: "Fully responsive catering website with hero slideshow, cuisine and service grids, filterable gallery, contact and WhatsApp integration, floating CTAs and mobile-first navigation.",
      github: "https://github.com/Sushmitagupta1/Shagun-Catering-Website-",
      live: "https://shaguncatering.com/"
    },
    {
      name: "FMS — Facility Management System",
      tech: ["Google Apps Script", "Google Sheets", "HTML/CSS/JavaScript"],
      description: "Google Apps Script web app on a Sheets backend with Admin/Employee portals, recurring daily, weekly and monthly task assignment, real-time status tracking and audit logs.",
      github: "https://github.com/Sushmitagupta1/fms-system-"
    },
    {
      name: "Automated Meeting Management System",
      tech: ["React 18", "Bootstrap 5", "FastAPI", "SQLite", "OpenAI Whisper", "Google Gemini"],
      description: "Meeting automation platform for recording upload, Whisper transcription, Gemini summaries and action-item extraction, with attendee tracking, PDF/Excel export, calendar view and Google/WhatsApp integrations.",
      github: "https://github.com/Sushmitagupta1/automated-meeting-management-system"
    },
    {
      name: "HRMS Salary Slip Automation",
      tech: ["Python", "Flask", "Node.js (OpenWA)", "SMTP"],
      description: "Automated monthly salary-slip delivery over WhatsApp and email by matching Excel employee data with PDF slips, with a Flask dashboard, dry-run mode, retries, delivery summaries and bulk or selected-recipient sending.",
      github: "https://github.com/Sushmitagupta1/HRMS"
    }
  ],
  projects: [
    {
      name: "Eye Site — AI Construction Site Monitoring",
      tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Python", "FFmpeg", "SQLite", "Claude Vision"],
      description: "Multi-camera AI construction-site monitor that ingests clips with Python/FFmpeg, analyses frames with Claude Vision for worker activity and safety hazards, and presents a live camera grid, clip archive and Plan vs Actual Gantt. Runs locally with a mock fallback so the full workflow works without a camera or API key.",
      github: "https://github.com/Sushmitagupta1/Eye-Site-AI-Construction-Site-Monitoring"
    },
    {
      name: "Nyayadoot — AI Gujarati Legal Translation & Verification Platform",
      tech: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS 4", "Ollama", "PDF/DOCX", "Vitest"],
      description: "Gujarati-to-English legal translation platform built on the idea that a fluent document is not a correct one. It enforces 1:1 segment alignment, preserves amounts, dates, section references and party names, applies glossary-driven terminology checks, then adds a semantic judge pass and an exportable fidelity report for human certification — fully on-premise with Ollama.",
      github: "https://github.com/Sushmitagupta1/Ai-verified-legal-translator"
    },
    {
      name: "Global Healthspace Studio — Healthcare Architecture Website",
      tech: ["HTML5", "CSS3", "Vanilla JavaScript", "SEO", "Responsive Design"],
      description: "Designed and shipped the live marketing website for Global Healthspace Studio, a healthcare architecture and planning practice. Multi-page responsive build with a shared design system, scroll-reveal motion, SEO/Open Graph metadata, structured data and an accessible enquiry form; hand-built HTML, CSS and JavaScript with no framework or build step.",
      github: "https://github.com/Sushmitagupta1/global-healthspace-website-",
      live: "https://globalhealthspaces.com/"
    },
    {
      name: "AI Engineering OS — Autonomous AI Software-Engineering Agent",
      tech: ["Python 3.11+", "MCP (Model Context Protocol)", "tree-sitter", "SQLite", "Docker", "pytest", "opencode CLI"],
      description: "Autonomous AI software-engineering agent built as three MCP servers (freeworker, repoindex, toolbox) that plans tasks, writes and debugs code, runs tests in a sandbox, reviews its own diff and learns from each run. Uses a tiered cost policy, review-before-apply with rollback, durable memory and an eval suite with metrics.",
      github: "https://github.com/Sushmitagupta1/ai-engineering-os"
    },
    {
      name: "AI Skincare WhatsApp Assistant — AI-Powered Customer Support & Sales Bot",
      tech: ["Python", "FastAPI", "Node.js", "TypeScript", "Baileys", "Docker", "REST APIs", "CSV", "pytest"],
      description: "AI-powered WhatsApp skincare assistant that analyses skin type and concerns, recommends products, answers FAQs and handles ordering, with customer profiling, human handoff and Docker deployment.",
      github: "https://github.com/Sushmitagupta1/ai-skincare-whatsapp-assistant-bot"
    },
    {
      name: "FEFO Smart Inventory & Expiry Management",
      tech: ["Node.js", "Express", "MongoDB", "React 18", "Vite", "Tailwind CSS"],
      description: "First-Expired-First-Out inventory system with expiry-dated lots, automatic oldest-first allocation, Code-128 barcode validation, auto-quarantine, expiry monitoring and real-time stock dashboards.",
      github: "https://github.com/Sushmitagupta1/fefo-inventory-system-"
    },
    {
      name: "Revly — AI-Powered Review & Reputation Management Platform",
      tech: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "FastAPI", "SQLAlchemy", "PostgreSQL", "Docker"],
      description: "Full-stack SaaS dashboard that unifies reviews from Google Business, Zomato, Swiggy, Reelo, Magicpin and TripAdvisor for multi-location restaurant brands, with sentiment trends, NPS gauges, ratings distribution, location leaderboards, AI reply generation and an Ask Revly assistant.",
      github: "https://github.com/Sushmitagupta1/Revly-an-social-media-review-and-reputation-managament-app"
    },
    {
      name: "Shagun Catering ERP / CRM",
      tech: ["React 19", "TypeScript", "FastAPI", "PostgreSQL 16", "Docker", "Google Gemini 2.0"],
      description: "Role-based catering ERP covering the full event lifecycle across 7 dashboards — Admin, Sales, Menu Planner, Presentation, Operations, Kitchen and Warehouse — with Gemini-powered menu generation, cost estimation and natural-language reports behind a 27-endpoint JWT-secured API.",
      github: "https://github.com/Sushmitagupta1/Shagun-CRM-ERP"
    },
    {
      name: "FMS — Facility Management System",
      tech: ["Google Apps Script", "Google Sheets", "HTML/CSS/JavaScript"],
      description: "Google Apps Script web app on a Sheets backend with Admin/Employee portals, recurring daily, weekly and monthly task assignment, real-time status tracking and audit logs.",
      github: "https://github.com/Sushmitagupta1/fms-system-"
    },
    {
      name: "Auto Google Business Profile Poster",
      tech: ["FastAPI", "SQLAlchemy", "APScheduler", "Pillow", "Jinja2", "Google OAuth 2.0", "Docker"],
      description: "Automated posting to Google Business Profiles with Facebook/Instagram cross-posting, programmatic promotional images, Jinja2 templates, review reply drafting and Docker deployment.",
      github: "https://github.com/Sushmitagupta1/Auto-Google-Business-Profile-social-media-post-creations-"
    },
    {
      name: "Shagun Catering Website",
      tech: ["HTML5", "CSS3", "Vanilla JavaScript"],
      description: "Fully responsive catering website with hero slideshow, cuisine and service grids, filterable gallery, contact and WhatsApp integration, floating CTAs and mobile-first navigation.",
      github: "https://github.com/Sushmitagupta1/Shagun-Catering-Website-",
      live: "https://shaguncatering.com/"
    },
    {
      name: "HRMS Salary Slip Automation",
      tech: ["Python", "Flask", "Node.js (OpenWA)", "SMTP"],
      description: "Automated monthly salary-slip delivery over WhatsApp and email by matching Excel employee data with PDF slips, with a Flask dashboard, dry-run mode, retries, delivery summaries and bulk or selected-recipient sending.",
      github: "https://github.com/Sushmitagupta1/HRMS"
    },
    {
      name: "Automated Meeting Management System",
      tech: ["React 18", "Bootstrap 5", "FastAPI", "SQLite", "OpenAI Whisper", "Google Gemini"],
      description: "Meeting automation platform for recording upload, Whisper transcription, Gemini summaries and action-item extraction, with attendee tracking, PDF/Excel export, calendar view and Google/WhatsApp integrations.",
      github: "https://github.com/Sushmitagupta1/automated-meeting-management-system"
    },
    {
      name: "Payroll Generator Automation Tool",
      tech: ["Python", "OpenPyXL", "Excel Automation"],
      description: "Outlet-wise, month-wise payroll automation with formula-driven salary calculations, attendance and overtime inputs, deductions and yearly consolidated summaries.",
      github: "https://github.com/Sushmitagupta1/payroll-generator-"
    },
    {
      name: "ERPNext Inventory & Distribution System",
      tech: ["ERPNext", "Frappe Framework", "Python", "JavaScript (frappe-ui)", "MariaDB"],
      description: "Customized ERPNext fork for multi-outlet distribution with Source/Outlet Order doctypes, Delivery Note challan lifecycle, item-level wastage tracking and vehicle/driver tracking.",
      github: "https://github.com/Sushmitagupta1/ERPNEXT-inventory-and-distribution"
    },
    {
      name: "Enterprise Inventory Management System",
      tech: ["Django 5", "Django REST Framework", "React 18", "TypeScript", "PostgreSQL", "SimpleJWT"],
      description: "Full-stack inventory platform with multi-warehouse stock, purchase and sales orders, Code-128/QR generation, low-stock alerts, JWT auth and PDF/Excel reporting.",
      github: "https://github.com/Sushmitagupta1/Inventory-management-system"
    },
    {
      name: "Facial Recognition Attendance System",
      tech: ["Python", "OpenCV", "NumPy", "Pandas", "Scikit-learn"],
      description: "Face-recognition attendance system using live webcam capture and K-Nearest Neighbors, with a full ML pipeline — cleaning, feature engineering, Z-score scaling and attendance logging.",
      github: "https://github.com/Sushmitagupta1/Facial-Recognition-Attendance-System-ph"
    },
    {
      name: "Library Management System",
      tech: ["Django 5", "Tailwind CSS", "HTMX", "Alpine.js", "Celery", "Redis"],
      description: "Production-grade library system with role-based access, circulation, holds queue, automatic fines, ISBN import via Google Books API and a patron self-service portal.",
      github: "https://github.com/Sushmitagupta1/Library-management-system"
    }
  ],
  education: [
    { degree: "B.Tech — Computer Science & Engineering (Data Science)", institution: "Brainware University", period: "2022 - 2025", score: "Score: 77%" },
    { degree: "Diploma — Electrical Engineering", institution: "Elitte Institute of Engineering & Management", period: "2019 - 2022", score: "Score: 74%" },
    { degree: "Secondary Education", institution: "Deshbandhu Vidyapith for Girls", period: "2018", score: "" }
  ],
  certifications: [
    { name: "Python Programming", issuer: "Udemy", year: "2024" },
    { name: "Mastering MySQL", issuer: "Udemy", year: "2024" },
    { name: "Java Programming: Basic to Advanced", issuer: "Udemy", year: "2024" },
    { name: "AI Fluency: Framework & Foundations", issuer: "Anthropic", year: "2026" }
  ],
  achievements: [
    "1st Runner-Up — Computer Awareness Program organized by Webel Technology Limited.",
    "Developed multiple real-world software solutions including HRMS, ERP systems, payroll automation tools, inventory management applications, and AI-powered reputation and attendance systems.",
    "Active contributor to personal software development projects hosted on GitHub."
  ],
  contact: {
    email: "guptasushmita166@gmail.com",
    phone: "+91 7003033902",
    location: "Kolkata, West Bengal, India",
    github: "https://github.com/Sushmitagupta1",
    linkedin: "https://www.linkedin.com/in/susmita-gupta-07b693249"
  }
};