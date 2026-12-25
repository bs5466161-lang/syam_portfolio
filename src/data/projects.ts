export interface ProjectTechGroup {
  category: string
  items: string[]
}

export interface ArchitectureStep {
  layer: string
  detail: string
}

export interface ProjectItem {
  id: string
  title: string
  category: string
  oneLiner: string
  shortDescription: string
  overview: string
  problem: string
  solution: string
  features: string[]
  roleAndResponsibilities: string[]
  architecture: ArchitectureStep[]
  techStack: ProjectTechGroup[]
  challenges: string[]
  applications: string[]
  githubUrl?: string
  liveUrl?: string
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart-upi-voice-assistant',
    title: 'Smart UPI Voice Assistant',
    category: 'FinTech · Android & Flutter',
    oneLiner:
      'Real-time Android voice announcement app that detects PhonePe UPI payment notifications and speaks the amount in Telugu or English.',
    shortDescription:
      'Built a real-time Android FinTech app using Flutter, Kotlin, NotificationListenerService, and Android TTS. Detects PhonePe payment notifications and announces amounts in Telugu or English for small merchants.',
    overview:
      'Smart UPI Voice Assistant is an Android application designed for small businesses, kirana stores, retail shops, and merchants receiving UPI QR payments. It detects incoming PhonePe payment notifications on the device and automatically announces the detected payment amount in Telugu or English, helping merchants confirm alerts without repeatedly checking their screens during busy hours.',
    problem:
      'Small shop owners repeatedly check their phones after customers scan QR codes, miss payment notifications during rush hours, and face language barriers with standard notification systems.',
    solution:
      'An event-driven Android + Flutter application using Kotlin NotificationListenerService, MethodChannel/EventChannel, and Android TextToSpeech (with optional sherpa-onnx offline voice models) to extract amounts, prevent duplicates, and announce payments in Telugu or English with local SQLite history.',
    features: [
      'Automatic PhonePe payment notification detection',
      'Telugu and English voice announcements with configurable speed & volume',
      'Duplicate notification prevention using IDs and time-based checks',
      'Local transaction alert history stored in SQLite',
      'Background notification monitoring & notification access diagnostics',
      'Offline speech capability when compatible voice models (sherpa-onnx) are installed',
    ],
    roleAndResponsibilities: [
      'Designed the modular event-driven application architecture',
      'Developed the merchant-friendly Flutter & Material UI',
      'Implemented native Android notification monitoring in Kotlin (NotificationListenerService)',
      'Integrated Android TextToSpeech and designed Flutter–Kotlin MethodChannel/EventChannel communication',
      'Implemented notification filtering, amount extraction, SQLite history, and duplicate detection',
    ],
    architecture: [
      { layer: 'Flutter UI', detail: 'Material UI, voice settings & SQLite alert history' },
      { layer: 'Bridge', detail: 'MethodChannel & EventChannel (Flutter ↔ Kotlin)' },
      { layer: 'Native Android', detail: 'Kotlin NotificationListenerService & amount parser' },
      { layer: 'Voice & Storage', detail: 'Android TTS / sherpa-onnx + SQLite & SharedPreferences' },
    ],
    techStack: [
      { category: 'Frontend', items: ['Flutter', 'Dart', 'Material UI'] },
      { category: 'Native Android', items: ['Kotlin', 'NotificationListenerService', 'Android TTS'] },
      { category: 'Offline Voice & Storage', items: ['sherpa-onnx', 'SQLite', 'SharedPreferences'] },
    ],
    challenges: [
      'Handling Android background restrictions and notification access permissions reliably',
      'Preventing duplicate voice announcements using notification IDs and time-window checks',
      'Note: Detects device notifications rather than independently verified bank settlements',
    ],
    applications: [
      'Kirana stores, retail shops, and small merchants using UPI QR codes',
      'Bilingual (Telugu & English) hands-free payment alert monitoring',
    ],
  },
  {
    id: 'raju-cell-point',
    title: 'Raju Cell Point — Retail & Mobile Store Website',
    category: 'Real-World Client Web App',
    oneLiner:
      'Full-stack retail website built for Raju Cell Point using React.js + Vite on the frontend and Express.js on the backend.',
    shortDescription:
      'Developed a real-world business website for Raju Cell Point using React.js, Vite, and Express.js. Delivers fast product & service browsing, responsive mobile-first layouts, and backend API integration.',
    overview:
      'Raju Cell Point is a real-world web application built for a mobile phone and accessories retail store. The frontend is powered by React.js and Vite for fast loading and responsive browsing across mobile and desktop devices, connected to a Node.js and Express.js backend for handling store data and customer inquiries.',
    problem:
      'Local mobile retail stores need a fast, accessible online presence where customers can browse available phones, accessories, and store services without relying solely on walk-in visits.',
    solution:
      'A responsive React.js + Vite storefront paired with an Express.js backend API, providing clean product/service presentation, fast page loads, and structured backend data handling.',
    features: [
      'Fast, responsive storefront built with React.js and Vite',
      'Express.js backend API for store data and inquiries',
      'Mobile-first layout tailored for smartphone shoppers',
      'Clean product, accessories, and store service sections',
      'Smooth navigation and accessible UI components',
    ],
    roleAndResponsibilities: [
      'Designed and built the complete frontend using React.js and Vite',
      'Developed the backend REST API using Node.js and Express.js',
      'Implemented responsive layouts for mobile, tablet, and desktop visitors',
    ],
    architecture: [
      { layer: 'Frontend', detail: 'React.js + Vite responsive retail storefront' },
      { layer: 'API Layer', detail: 'Node.js & Express.js REST endpoints' },
      { layer: 'Data & Services', detail: 'Store catalog, services & customer inquiry handling' },
    ],
    techStack: [
      { category: 'Frontend', items: ['React.js', 'Vite', 'JavaScript'] },
      { category: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
    ],
    challenges: [
      'Keeping initial load times fast on mobile networks using Vite bundling',
      'Structuring clean Express.js endpoints for maintainable store updates',
    ],
    applications: [
      'Local mobile & electronics retail storefronts',
      'Small business digital catalogs and customer inquiry portals',
    ],
  },
  {
    id: 'leave-management',
    title: 'Smart Employee Leave Management & Approval System',
    category: 'Full Stack Web Application',
    oneLiner:
      'Web-based workflow platform digitizing employee leave requests, approvals, and status tracking.',
    shortDescription:
      'Built a role-based leave management platform with React.js, Node.js, Express.js, and MySQL. Streamlines leave requests, manager and faculty approvals, RESTful API integration, and real-time status updates through responsive interfaces.',
    overview:
      'The Smart Employee Leave Management & Approval System replaces manual paper and email leave tracking with a structured web application. Employees submit leave requests online, while managers and faculty review, approve, or reject requests according to their assigned roles. Built as a full-stack solution using React.js, Node.js, Express.js, and MySQL, the platform centralizes leave records and provides timely status visibility across desktop and mobile screens.',
    problem:
      'Manual leave requests handled through emails, messages, or paper forms make it difficult to track pending approvals, maintain consistent records, and give employees clear visibility into request status.',
    solution:
      'A centralized web application with role-based access control separating employee, faculty, and manager actions. RESTful APIs connect responsive React.js views to a structured MySQL database, enabling reliable leave submission, approval workflows, and status updates.',
    features: [
      'Role-based access control for managers and faculty',
      'Employee leave request submission form',
      'Structured leave approval and rejection workflows',
      'RESTful API integration between frontend and backend',
      'Real-time leave status updates for applicants and reviewers',
      'Responsive user interfaces for desktop and mobile devices',
    ],
    roleAndResponsibilities: [
      'Implemented role-based access flows distinguishing requester and approver permissions',
      'Developed RESTful API endpoints using Node.js and Express.js for leave requests and approvals',
      'Built approval and rejection workflow logic backed by MySQL data storage',
      'Created interactive, responsive UI components with React.js',
    ],
    architecture: [
      { layer: 'Frontend', detail: 'React.js responsive UI with role-aware views' },
      { layer: 'API Layer', detail: 'Node.js & Express.js RESTful API endpoints' },
      { layer: 'Workflow Logic', detail: 'Role-based access & approval state transitions' },
      { layer: 'Database', detail: 'MySQL relational storage for users & leave records' },
    ],
    techStack: [
      { category: 'Frontend', items: ['React.js', 'JavaScript'] },
      { category: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
      { category: 'Database', items: ['MySQL'] },
    ],
    challenges: [
      'Enforcing clear separation between employee, faculty, and manager actions across both UI and API routes',
      'Designing predictable state transitions for pending, approved, and rejected leave requests',
      'Ensuring responsive layouts remain easy to use when reviewing requests on smaller screens',
    ],
    applications: [
      'Academic institutions managing faculty and staff leave schedules',
      'Small to mid-sized organizations digitizing internal HR approval workflows',
    ],
  },
  {
    id: 'ai-editable-dashboard',
    title: 'AI-Powered Editable Dashboard',
    category: 'AI & Data Visualization',
    oneLiner:
      'MERN-stack analytics dashboard turning user queries into editable, data-driven visualizations.',
    shortDescription:
      'Developed an AI/ML-assisted analytics dashboard using React.js, Node.js, Express.js, and MongoDB. Retrieves database records and generates dynamic, editable visualizations from user queries to simplify data exploration.',
    overview:
      'The AI-Powered Editable Dashboard is a MERN-stack analytics application that bridges database records with interactive visual reporting. Users submit queries and receive dynamic charts generated from stored data, with the ability to edit visualizations directly in the interface. Combining React.js, Node.js, Express.js, MongoDB, and AI/ML assistance, the project focuses on making structured data easier to explore, adjust, and interpret without writing manual queries.',
    problem:
      'Static reports and rigid dashboards make it slow for users to inspect changing database records or customize charts when answering new analytical questions.',
    solution:
      'A query-driven dashboard connected directly to MongoDB through Express.js APIs. AI/ML-assisted interpretation helps translate user intent into dynamic, editable visual components inside a responsive React.js interface.',
    features: [
      'Query-driven data visualization generation',
      'Direct MongoDB database integration',
      'Dynamic chart rendering and dashboard views',
      'Editable visualizations users can refine interactively',
      'AI/ML-assisted interpretation of underlying data',
    ],
    roleAndResponsibilities: [
      'Built the interactive dashboard frontend in React.js',
      'Integrated Node.js and Express.js backend services with MongoDB',
      'Implemented query-driven visualization generation and editing flows',
    ],
    architecture: [
      { layer: 'User Input', detail: 'Query-driven controls in React.js dashboard' },
      { layer: 'Backend API', detail: 'Node.js & Express.js data retrieval layer' },
      { layer: 'AI/ML Layer', detail: 'Query interpretation & visualization mapping' },
      { layer: 'Database', detail: 'MongoDB document storage for records' },
    ],
    techStack: [
      { category: 'Frontend', items: ['React.js'] },
      { category: 'Backend', items: ['Node.js', 'Express.js'] },
      { category: 'Database', items: ['MongoDB'] },
      { category: 'Intelligence', items: ['AI/ML'] },
    ],
    challenges: [
      'Mapping flexible query outputs cleanly into consistent chart data structures',
      'Keeping editable visualization states synchronized with retrieved database records',
      'Balancing AI-assisted interpretation with predictable, transparent data rendering',
    ],
    applications: [
      'Internal business reporting and ad-hoc data exploration',
      'Self-service analytics interfaces for non-technical team members',
    ],
  },
  {
    id: 'tltmp-platform',
    title: 'TLTMP – Technical Learning & Training Management Platform',
    category: 'Cross-Platform LMS',
    oneLiner:
      'Cross-platform learning and training platform covering enrollment, practice, assessments, and certificates.',
    shortDescription:
      'Developed a cross-platform LMS with React.js, Flutter, Node.js, Express.js, and PostgreSQL. Supports enrollment, practice modules, assessments, certificates, role-based dashboards, trainer monitoring, and Super Admin audit controls.',
    overview:
      'TLTMP is a cross-platform Technical Learning & Training Management Platform designed to support the full student learning lifecycle across web and mobile. Students enroll in structured courses, work through practice modules, complete assessments, track performance, and earn certificates. On the administrative side, trainers monitor student progress and Super Admins oversee platform operations through role-based dashboards and audit controls powered by secure Node.js, Express.js, JWT, and PostgreSQL APIs.',
    problem:
      'Training programs often scatter enrollment, practice tasks, assessments, certificates, and progress monitoring across disconnected tools, making lifecycle tracking difficult for both students and trainers.',
    solution:
      'A unified cross-platform platform combining React.js for web and Flutter for mobile against a shared Node.js and PostgreSQL backend. Role-based dashboards give students, trainers, and Super Admins tailored workflows secured with JWT authentication.',
    features: [
      'Student enrollment and structured course management',
      'Integrated learning and practice modules',
      'Student assessment workflows',
      'Individual performance and progress tracking',
      'Course completion tracking and certificate generation',
      'Role-based dashboards for students, trainers, and admins',
      'Super Admin audit controls and trainer progress monitoring',
    ],
    roleAndResponsibilities: [
      'Contributed to cross-platform development using React.js and Flutter',
      'Built role-based dashboard interfaces and course management workflows',
      'Developed secure REST APIs with Node.js, Express.js, and JWT authentication',
      'Implemented student progress monitoring features backed by PostgreSQL',
    ],
    architecture: [
      { layer: 'Clients', detail: 'React.js web app & Flutter mobile app' },
      { layer: 'Auth & API', detail: 'Node.js, Express.js REST APIs with JWT' },
      { layer: 'Access Layer', detail: 'Role-based dashboards & Super Admin audits' },
      { layer: 'Database', detail: 'PostgreSQL relational schema for LMS lifecycle' },
    ],
    techStack: [
      { category: 'Web Frontend', items: ['React.js'] },
      { category: 'Mobile', items: ['Flutter'] },
      { category: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
      { category: 'Security', items: ['JWT'] },
      { category: 'Database', items: ['PostgreSQL'] },
    ],
    challenges: [
      'Keeping course, assessment, and progress data consistent across both React.js and Flutter clients',
      'Structuring role-based permissions cleanly for students, trainers, and Super Admins',
      'Designing secure REST API contracts with JWT verification for protected lifecycle actions',
    ],
    applications: [
      'Technical training institutes delivering structured course programs',
      'Organizations running internal upskilling and certification cohorts',
    ],
  },
  {
    id: 'student-management-system',
    title: 'Student Management System',
    category: 'Cross-Platform Administration',
    oneLiner:
      'Centralized cross-platform platform for academic records, assessments, trainer analytics, and RBAC.',
    shortDescription:
      'Built a centralized Student Management System with React.js, Flutter, Node.js, Express.js, and PostgreSQL. Enables profile, course, and assessment management alongside trainer analytics, Super Admin controls, and RBAC.',
    overview:
      'The Student Management System centralizes academic administration across web and mobile interfaces. Built with React.js, Flutter, Node.js, Express.js, and PostgreSQL, it organizes student profiles, courses, assessments, and academic performance in one place. Trainers review learner analytics, while Super Admins manage administrative controls and audit tracking governed by role-based access control (RBAC) and JWT-protected APIs.',
    problem:
      'Managing student records, assessments, and performance updates across separate spreadsheets and tools creates synchronization issues and weakens administrative oversight.',
    solution:
      'A centralized PostgreSQL-backed platform accessed through React.js web views and Flutter mobile screens. RBAC enforces clear permissions across trainer analytics, student management modules, and Super Admin audit controls.',
    features: [
      'Student profile management',
      'Course and enrollment management',
      'Assessment management and grading records',
      'Academic performance tracking',
      'Trainer analytics views',
      'Super Admin controls and audit tracking',
      'Cross-platform data synchronization',
    ],
    roleAndResponsibilities: [
      'Developed student management modules for profiles, courses, and assessments',
      'Built trainer analytics views to review academic progress',
      'Implemented Super Admin administrative controls and audit tracking flows',
      'Configured RBAC permissions across protected platform operations',
    ],
    architecture: [
      { layer: 'Clients', detail: 'React.js web & Flutter mobile interfaces' },
      { layer: 'Security', detail: 'JWT authentication with RBAC middleware' },
      { layer: 'API Layer', detail: 'Node.js & Express.js REST services' },
      { layer: 'Database', detail: 'PostgreSQL centralized academic database' },
    ],
    techStack: [
      { category: 'Web Frontend', items: ['React.js'] },
      { category: 'Mobile', items: ['Flutter'] },
      { category: 'Backend', items: ['Node.js', 'Express.js'] },
      { category: 'Security', items: ['JWT', 'RBAC'] },
      { category: 'Database', items: ['PostgreSQL'] },
    ],
    challenges: [
      'Synchronizing academic records reliably between web and mobile clients',
      'Designing granular RBAC rules without complicating day-to-day trainer workflows',
      'Maintaining clean audit traceability for administrative updates',
    ],
    applications: [
      'Training centers and colleges centralizing student lifecycle records',
      'Multi-role academic teams requiring trainer visibility and admin oversight',
    ],
  },
  {
    id: 'ai-command-control',
    title: 'AI Command Control',
    category: 'AI Analytics Platform',
    oneLiner:
      'AI-powered analytics interface converting natural-language questions into reactive dashboards and metrics.',
    shortDescription:
      'Developed an AI analytics platform using React.js, Flutter, Node.js, Express.js, PostgreSQL, and AI/LLM APIs. Converts natural-language questions into dynamic dashboards, charts, and metrics with multi-query interaction.',
    overview:
      'AI Command Control is a cross-platform analytics platform that turns natural-language questions into dynamic dashboards, charts, and metrics. Built with React.js, Flutter, Node.js, Express.js, PostgreSQL, and AI/LLM APIs, it provides a unified interface where users can submit multiple queries simultaneously and receive interpreted visual insights instead of navigating static menus.',
    problem:
      'Exploring complex datasets often requires building custom reports or juggling multiple disconnected dashboard views, slowing down decision-making.',
    solution:
      'A command-driven analytics interface connected to AI/LLM APIs and PostgreSQL. Users ask questions in plain language and receive reactive charts, analytical metrics, and structured dashboard views inside a unified React.js and Flutter experience.',
    features: [
      'Natural-language command interface for analytics',
      'AI-driven data interpretation using LLM APIs',
      'Dynamic dashboard generation from user queries',
      'Interactive charts and analytical metrics',
      'Support for multiple simultaneous query interactions',
      'Unified cross-platform analytics interface',
    ],
    roleAndResponsibilities: [
      'Developed cross-platform application interfaces in React.js and Flutter',
      'Integrated AI/LLM APIs for natural-language data interpretation',
      'Built Node.js and Express.js backend APIs backed by PostgreSQL',
      'Implemented reactive visualization rendering for dynamic query responses',
    ],
    architecture: [
      { layer: 'Interface', detail: 'Unified React.js & Flutter command UI' },
      { layer: 'AI Layer', detail: 'AI/LLM API interpretation for multi-query input' },
      { layer: 'Backend', detail: 'Node.js & Express.js API orchestration' },
      { layer: 'Database', detail: 'PostgreSQL structured dataset storage' },
    ],
    techStack: [
      { category: 'Web Frontend', items: ['React.js'] },
      { category: 'Mobile', items: ['Flutter'] },
      { category: 'Backend', items: ['Node.js', 'Express.js'] },
      { category: 'Database', items: ['PostgreSQL'] },
      { category: 'AI', items: ['AI/LLM APIs'] },
    ],
    challenges: [
      'Handling multiple simultaneous user queries smoothly in a reactive dashboard layout',
      'Structuring LLM API responses into reliable chart and metric definitions',
      'Keeping the unified interface responsive across both desktop web and mobile screens',
    ],
    applications: [
      'Executive and operations dashboards driven by natural-language queries',
      'Cross-platform analytics tools for teams exploring complex operational datasets',
    ],
  },
  {
    id: 'nutrition-ai',
    title: 'NutritionAI – AI Nutrition & Weight Manager',
    category: 'AI & Wellness Application',
    oneLiner:
      'Cross-platform AI nutrition and weight-management app for meal planning, recipes, and progress tracking.',
    shortDescription:
      'Developed a cross-platform wellness app with React.js, Flutter, Node.js, Express.js, PostgreSQL, and AI/LLM APIs. Features personalized meal recommendations, AI-generated recipes, calorie tracking, weight monitoring, and progress analytics.',
    overview:
      'NutritionAI is a cross-platform nutrition and weight-management application built to help users plan meals, monitor daily calorie intake, and track personal wellness goals. Using React.js on web and Flutter on mobile connected to Node.js, Express.js, PostgreSQL, and AI/LLM APIs, the platform combines structured nutrition tracking with AI-generated recipes and personalized meal recommendations.',
    problem:
      'Manual meal logging and generic diet plans make it difficult for individuals to stay consistent with calorie tracking and personalized nutrition goals.',
    solution:
      'A guided nutrition and weight-management app pairing PostgreSQL-backed tracking with AI/LLM APIs for personalized meal recommendations and recipe generation across web and mobile.',
    features: [
      'Personalized meal recommendations',
      'AI-generated recipes aligned with user preferences',
      'Daily calorie tracking',
      'Weight monitoring logs',
      'Structured nutrition planning',
      'Visual progress analytics',
    ],
    roleAndResponsibilities: [
      'Developed cross-platform interfaces using React.js and Flutter',
      'Built REST APIs with Node.js and Express.js for nutrition data management',
      'Implemented meal planning, recipe, and progress tracking features',
      'Integrated AI/LLM APIs for recommendations and recipe generation',
    ],
    architecture: [
      { layer: 'Clients', detail: 'React.js web app & Flutter mobile app' },
      { layer: 'API Layer', detail: 'Node.js & Express.js REST APIs' },
      { layer: 'AI Layer', detail: 'AI/LLM APIs for recipes & meal suggestions' },
      { layer: 'Database', detail: 'PostgreSQL storage for logs, plans & goals' },
    ],
    techStack: [
      { category: 'Web Frontend', items: ['React.js'] },
      { category: 'Mobile', items: ['Flutter'] },
      { category: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
      { category: 'Database', items: ['PostgreSQL'] },
      { category: 'AI', items: ['AI/LLM APIs'] },
    ],
    challenges: [
      'Organizing daily calorie, weight, and meal plan records cleanly in PostgreSQL',
      'Integrating AI-generated recipe outputs into structured, readable UI cards',
      'Maintaining a consistent tracking experience across React.js and Flutter',
    ],
    applications: [
      'Personal nutrition and calorie-tracking apps for everyday wellness goals',
      'Meal-planning companions for individuals seeking structured recipe ideas',
    ],
  },
  {
    id: 'ai-healthcare-assistant',
    title: 'AI Healthcare Assistant',
    category: 'AI & Conversational Web App',
    oneLiner:
      'MERN-stack conversational healthcare information platform with contextual AI responses and JWT auth.',
    shortDescription:
      'Developed a MERN-stack AI Healthcare Assistant using MongoDB, Express.js, React.js, Node.js, AI/LLM APIs, and JWT. Delivers conversational health information, symptom-related analysis, contextual responses, and user health-data management.',
    overview:
      'The AI Healthcare Assistant is a MERN-stack web application that provides an accessible conversational interface for general health information. Users authenticate securely with JWT, manage their health-related entries, and interact with an AI/LLM-powered assistant that offers contextual responses and symptom-related information analysis through responsive React.js dashboard views.',
    problem:
      'Finding structured, contextual health information online can feel fragmented and overwhelming, especially when users want a single authenticated workspace to organize personal health notes.',
    solution:
      'A responsive MERN-stack platform pairing a conversational AI/LLM interface with JWT-secured authentication and MongoDB-backed health-data management so users can review information in one organized place.',
    features: [
      'AI-powered conversational health interface',
      'Structured health information responses',
      'Symptom-related information analysis',
      'Contextual AI responses across conversation turns',
      'JWT-based user authentication',
      'Personal health-data management',
      'Responsive dashboard interfaces',
    ],
    roleAndResponsibilities: [
      'Integrated AI/LLM services for conversational health responses',
      'Implemented JWT-based authentication and protected backend routes',
      'Developed Node.js, Express.js, and MongoDB backend services',
      'Built responsive React.js healthcare dashboard and chat interfaces',
    ],
    architecture: [
      { layer: 'Frontend', detail: 'Responsive React.js chat & dashboard UI' },
      { layer: 'Auth & API', detail: 'Node.js, Express.js APIs protected with JWT' },
      { layer: 'AI Layer', detail: 'AI/LLM service integration for contextual replies' },
      { layer: 'Database', detail: 'MongoDB storage for users & health records' },
    ],
    techStack: [
      { category: 'Frontend', items: ['React.js'] },
      { category: 'Backend', items: ['Node.js', 'Express.js'] },
      { category: 'Database', items: ['MongoDB'] },
      { category: 'Security', items: ['JWT'] },
      { category: 'AI', items: ['AI/LLM APIs'] },
    ],
    challenges: [
      'Maintaining clear conversation context while calling external AI/LLM services',
      'Protecting user-specific health records with JWT authentication middleware',
      'Designing calm, readable responsive interfaces for conversational content',
    ],
    applications: [
      'Informational healthcare portals with conversational guidance',
      'Personal health-note dashboards with AI-assisted Q&A workflows',
    ],
  },
]
