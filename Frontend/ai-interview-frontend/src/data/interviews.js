import {
    Gamepad2,
    Coffee,
    Code2,
    Database,
    Palette,
    Bug,
    Boxes,
    Server,
    Globe,
    Smartphone,
    Brain,
    BarChart3,
    Sparkles,
    Cuboid,
    Package,
    ClipboardList,
    GitBranch,
    ShieldCheck,
    Monitor,
    Cpu
} from "lucide-react";

const interviews = [

    // DEVELOPMENT

   {
    title: "Java Developer",
    recommended: [
    "Spring Boot Developer",
    "Backend Developer",
    "Full Stack Developer"
],
    category: "Development",
    description: "Core Java, OOP, Collections, Multithreading and Spring fundamentals.",
    icon: Coffee,

    interviewTypes: [
        "HR",
        "Technical",
        "Coding",
        "OOP & Collections",
        "Mixed"
    ]
},

    {
        title: "Spring Boot Developer",
        recommended: [
    "Java Developer",
    "Backend Developer",
    "Full Stack Developer"
],
        category: "Development",
        description: "REST APIs, Security, JPA, MySQL and backend architecture.",
        
        icon: Server,
        // Spring Boot Developer
interviewTypes: [
    "HR",
    "Technical",
    "REST API Design",
    "Spring Security",
    "Mixed"
]
    },

    {
        title: "Frontend Developer",
        recommended: [
    "Full Stack Developer",
    "UI / UX Designer",
    "Backend Developer"
],
        category: "Development",
        description: "HTML, CSS, JavaScript, React and responsive UI.",
       
        icon: Code2,
        // Frontend Developer
interviewTypes: [
    "HR",
    "Technical",
    "JavaScript Coding",
    "React Challenge",
    "Mixed"
]
    },

    {
        title: "Backend Developer",
        recommended: [
    "Java Developer",
    "Spring Boot Developer",
    "Full Stack Developer"
],
        category: "Development",
        description: "Server-side development, APIs, databases and authentication.",
        
        icon: Boxes,
        // Backend Developer
interviewTypes: [
    "HR",
    "Technical",
    "API Design",
    "Database & SQL",
    "Mixed"
]
    },

    {
        title: "Full Stack Developer",
        recommended: [
    "Frontend Developer",
    "Backend Developer",
    "Spring Boot Developer"
],
        category: "Development",
        description: "Frontend + backend interview preparation.",
        
        icon: Globe,
        // Full Stack Developer
interviewTypes: [
    "HR",
    "Frontend",
    "Backend",
    "System Design",
    "Mixed"
]

    },

    {
        title: "Python Developer",
        recommended: [
    "AI / ML Engineer",
    "Data Scientist",
    "Backend Developer"
],
        category: "Development",
        description: "Python programming, Django, Flask and problem solving.",
        
        icon: Cpu,
        // Python Developer
interviewTypes: [
    "HR",
    "Technical",
    "Python Coding",
    "Problem Solving",
    "Mixed"
]
    },

    {
        title: "Node.js Developer",
        recommended: [
    "Backend Developer",
    "Full Stack Developer",
    "Frontend Developer"
],
        category: "Development",
        description: "Express.js, REST APIs and backend services.",
       
        icon: GitBranch,
        // Node.js Developer
interviewTypes: [
    "HR",
    "Technical",
    "Express.js",
    "API Development",
    "Mixed"
]

    },

    {
        title: "Android Developer",
        recommended: [
    "Java Developer",
    "Frontend Developer",
    "Backend Developer"
],
        category: "Development",
        description: "Android SDK, Kotlin, Java and mobile development.",
       
        icon: Smartphone,
        // Android Developer
interviewTypes: [
    "HR",
    "Technical",
    "Kotlin/Java",
    "Android Concepts",
    "Mixed"
]
    },

    // DATA

    {
        title: "SQL Developer",
        recommended: [
    "Data Analyst",
    "Data Scientist",
    "AI / ML Engineer"
],
        category: "Data",
        description: "Queries, joins, indexing and database optimization.",
       
        icon: Database,
        // SQL Developer
interviewTypes: [
    "HR",
    "SQL Queries",
    "Database Design",
    "Query Optimization",
    "Mixed"
]
    },

    {
        title: "Data Analyst",
        recommended: [
    "SQL Developer",
    "Data Scientist",
    "AI / ML Engineer"
],
        category: "Data",
        description: "Excel, SQL, Power BI and data visualization.",
        
        icon: BarChart3,
        // Data Analyst
interviewTypes: [
    "HR",
    "SQL",
    "Excel",
    "Case Study",
    "Mixed"
]
    },

    {
        title: "Data Scientist",
        recommended: [
    "AI / ML Engineer",
    "SQL Developer",
    "Data Analyst"
],
        category: "Data",
        description: "Machine learning, Python and statistics.",
       
        icon: Brain,
        // Data Scientist
interviewTypes: [
    "HR",
    "Machine Learning",
    "Statistics",
    "Python",
    "Case Study",
    "Mixed"
]
    },

    {
        title: "AI / ML Engineer",
        recommended: [
    "Data Scientist",
    "Python Developer",
    "Data Analyst"
],
        category: "Data",
        description: "Deep learning, NLP and AI system design.",
        
        icon: Sparkles,
        // AI / ML Engineer
interviewTypes: [
    "HR",
    "Machine Learning",
    "Deep Learning",
    "AI System Design",
    "Mixed"
]

    },

    // GAME

    {
        title: "Game Designer",
        recommended: [
    "Game Developer",
    "Unity Developer",
    "Unreal Engine Developer"
],
        category: "Game",
        description: "Gameplay systems, balancing, level design and player experience.",
        
        icon: Gamepad2,
        // Game Designer
interviewTypes: [
    "HR",
    "Portfolio Review",
    "Game Design",
    "Gameplay Analysis",
    "Design Challenge",
    "Mixed"
]
    },

    {
        title: "Game Developer",
        recommended: [
    "Game Designer",
    "Unity Developer",
    "Unreal Engine Developer"
],
        category: "Game",
        description: "Game programming, optimization and gameplay implementation.",
        
        icon: Package,
        // Game Developer
interviewTypes: [
    "HR",
    "Technical",
    "Gameplay Programming",
    "Coding",
    "Mixed"
]
    },

    {
        title: "Unity Developer",
        recommended: [
    "Game Developer",
    "Game Designer",
    "Unreal Engine Developer"
],
        category: "Game",
        description: "Unity, C#, physics and gameplay scripting.",
        
        icon: Cuboid,
        // Unity Developer
interviewTypes: [
    "HR",
    "Unity",
    "C#",
    "Gameplay Programming",
    "Mixed"
]
    },

    {
        title: "Unreal Engine Developer",
        recommended: [
    "Game Developer",
    "Game Designer",
    "Unity Developer"
],

        category: "Game",
        description: "Blueprints, C++, Unreal Engine systems and optimization.",
       
        icon: Monitor,
        // Unreal Engine Developer
interviewTypes: [
    "HR",
    "Blueprints",
    "C++",
    "Gameplay Systems",
    "Mixed"
]
    },

    // DESIGN

    {
        title: "UI / UX Designer",
        recommended: [
    "Frontend Developer",
    "Product Manager",
    "Full Stack Developer"
],
        category: "Design",
        description: "Design thinking, Figma, wireframing and usability.",
        
        icon: Palette,
        // UI / UX Designer
interviewTypes: [
    "HR",
    "Portfolio Review",
    "UI Challenge",
    "UX Case Study",
    "Mixed"
]
    },

    {
        title: "Product Manager",
        recommended: [
    "UI / UX Designer",
    "Data Analyst",
    "Frontend Developer"
],
        category: "Design",
        description: "Product strategy, roadmaps and stakeholder communication.",
        
        icon: ClipboardList,
        // Product Manager
interviewTypes: [
    "HR",
    "Product Sense",
    "Product Strategy",
    "Case Study",
    "Mixed"
]
    },

    // QA

    {
        title: "QA Engineer",
        recommended: [
    "DevOps Engineer",
    "Backend Developer",
    "Frontend Developer"
],
        category: "QA",
        description: "Manual testing, Selenium and software quality assurance.",
       
        icon: Bug,
        // QA Engineer
interviewTypes: [
    "HR",
    "Manual Testing",
    "Automation Testing",
    "Bug Analysis",
    "Mixed"
]
    },

    {

        title: "DevOps Engineer",
        recommended: [
    "Backend Developer",
    "QA Engineer",
    "Full Stack Developer"
],
        category: "QA",
        description: "Docker, Kubernetes, CI/CD and cloud deployment.",
        
        icon: ShieldCheck,
        // DevOps Engineer
interviewTypes: [
    "HR",
    "Cloud",
    "Docker & Kubernetes",
    "CI/CD",
    "Mixed"
]
    }

];

export default interviews;