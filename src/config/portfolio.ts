export interface Project {
  title: string;
  type: string;
  description: string;
  highlights: string[];
  techStack: string[];
  github: string;
  liveDemo?: string;
  featured?: boolean;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade: string;
  details?: string;
}

export interface ResumeVariant {
  title: string;
  description: string;
  fileName: string;
  icon: string; // Used to select Lucide icons dynamically
}

export interface ContactInfo {
  email: string;
  github: string;
  linkedin: string;
}

export const PORTFOLIO_DATA = {
  personalInfo: {
    name: "Narmadha Devi M",
    title: "Computer Science Student • Software Developer • Security Enthusiast",
    shortTagline: "Building secure, reliable, and scalable systems at the intersection of Backend Engineering, Cybersecurity, and Applied AI.",
    aboutHeadline: "Aspiring Software Engineer focused on Backend Engineering, Security, and Applied AI",
    bio: [
      "I am a B.Tech Computer Science student with a strong interest in software development, backend systems, cybersecurity, and applied AI/ML. I enjoy building systems that are reliable, secure, and practical—whether that involves engineering robust backend APIs, creating security-focused utility tools, or developing machine learning models.",
      "My experience covers building full-stack applications, robust backend systems, and AI-driven solutions. I leverage tools and languages like Python, Java, FastAPI, Flask, and SQL databases, focusing on clean code, validation safety, and reliable performance.",
      "I am passionate about solving real-world problems through scalable system design and continuously learning emerging technologies. I am currently seeking internship and entry-level software engineering roles where I can contribute to building secure and impactful software."
    ]
  },
  skills: [
    {
      title: "Languages",
      skills: ["Python", "Java", "SQL", "C++"]
    },
    {
      title: "Frameworks & Libraries",
      skills: ["FastAPI", "Flask", "React", "TensorFlow", "OpenCV", "Scikit-learn"]
    },
    {
      title: "Databases & ORMs",
      skills: ["MySQL", "SQLite", "SQLAlchemy"]
    },
    {
      title: "Tools & Platforms",
      skills: ["Git", "GitHub", "AWS", "VS Code", "Postman", "Ollama"]
    }
  ] as SkillCategory[],
  projects: [
    {
      title: "AI Streaming Chat System",
      type: "Full Stack / Backend / AI",
      description: "Developed a full-stack AI chat system delivering real-time token-streamed responses with persistent conversation storage.",
      highlights: [
        "Built an asynchronous FastAPI backend for real-time response streaming using Ollama",
        "Implemented modular model routing and backend health checks",
        "Designed persistent storage for chat history using SQLite and SQLAlchemy",
        "Developed a responsive React frontend for seamless messaging interaction"
      ],
      techStack: ["FastAPI", "React", "SQLite", "SQLAlchemy", "Ollama"],
      github: "https://github.com/Narmadha05/AI-streaming-chat-",
      featured: true
    },
    {
      title: "Secure Notes System",
      type: "Backend Development / Security",
      description: "Built a secure note management application focused on protecting sensitive user data through strong cryptographic protections and access controls.",
      highlights: [
        "Implemented secure user authentication and login session workflows",
        "Designed encrypted storage for confidential user notes",
        "Enforced strict row-level access control to protect user-specific data",
        "Built secure CRUD operations protecting against common OWASP vulnerabilities"
      ],
      techStack: ["Python", "Flask", "SQLite", "Cryptography"],
      github: "https://github.com/Narmadha05/Secure-Notes-System",
      featured: true
    },
    {
      title: "Security Alert Triage and Correlation Engine",
      type: "Cybersecurity / Security Engineering",
      description: "Designed a rule-based security analysis system that processes raw security alerts, assigns severity scores, and correlates related events to support incident prioritization.",
      highlights: [
        "Ingested and parsed raw JSON logs using rule-based risk evaluation",
        "Assigned threat severity scores based on malicious indicators",
        "Correlated related alerts across common source IPs and temporal proximity",
        "Generated consolidated incident-level summaries for rapid SOC triage"
      ],
      techStack: ["Python", "JSON", "Regular Expressions"],
      github: "https://github.com/Narmadha05/Security-Alert-Triage-System",
      featured: true
    },
    {
      title: "Distributed Student Information System",
      type: "Backend Systems / Distributed Systems",
      description: "Developed a distributed backend system to manage academic information flow across departmental boundary layers.",
      highlights: [
        "Built modular Java backend services for academic records management",
        "Implemented transactional routing logic between distributed services",
        "Designed validation and parsing algorithms for reliable data handling",
        "Utilized JDBC for atomic, consistent database updates"
      ],
      techStack: ["Java", "JDBC", "SQL"],
      github: "https://github.com/Narmadha05/SIS",
      featured: true
    },
    {
      title: "Aerodynamic VAWT Optimization Framework",
      type: "AI / Machine Learning / Optimization",
      description: "Developed an AI-driven optimization framework to improve aerodynamic performance of vertical axis wind turbines.",
      highlights: [
        "Generated diverse airfoil designs using Latin Hypercube Sampling",
        "Evaluated aerodynamic performance using XFOIL simulation modules",
        "Trained neural network surrogate models (Scikit-learn) for performance prediction",
        "Applied Genetic Algorithms (DEAP) to evolve highly optimized turbine airfoils"
      ],
      techStack: ["Python", "Scikit-learn", "Pandas", "DEAP", "XFOIL"],
      github: "https://github.com/Narmadha05/Airfoil-Optimization",
      featured: true
    },
    {
      title: "Plastic Waste Segregation System",
      type: "Computer Vision / Deep Learning",
      description: "Built a CNN-based waste classification system to categorize materials as organic or recyclable to automate sorting processes.",
      highlights: [
        "Designed and trained a Convolutional Neural Network (CNN) model using TensorFlow",
        "Preprocessed and augmented image datasets to improve generalized classification performance",
        "Achieved automated sorting pipelines with high inference speed"
      ],
      techStack: ["Python", "TensorFlow", "OpenCV", "CNN"],
      github: "https://github.com/Narmadha05/CNN-for-plastic-waste-segregation",
      featured: false
    },
    {
      title: "Mental Health Support Chatbot",
      type: "NLP / AI Agent",
      description: "Developed an AI-powered conversational chatbot to provide supportive and empathetic interactions.",
      highlights: [
        "Designed structured conversational trees and intents using Natural Language Processing (NLP)",
        "Focused on high-responsiveness and conversational intelligence in user dialogue",
        "Implemented custom text classification for empathetic responses"
      ],
      techStack: ["Python", "NLTK", "Flask", "NLP"],
      github: "https://github.com/Narmadha05/Mental-health-chatbot",
      featured: false
    }
  ] as Project[],
  experience: [
    {
      role: "Graduate Engineering Trainee – Software Development Intern",
      company: "Dhobi G | Cinkod Technology",
      period: "June 2026 – Present",
      description: "Working in an engineering-focused environment to gain hands-on experience in software development, backend systems, and product engineering.",
      highlights: [
        "Participating in backend development workflows, writing maintainable code and robust tests",
        "Exploring scalable system designs, learning APIs, data structures, and database optimization",
        "Collaborating with the product engineering team to translate feature requests into technical implementations"
      ]
    }
  ] as ExperienceItem[],
  education: [
    {
      degree: "Bachelor of Technology in Computer Science and Engineering",
      institution: "SRM Institute of Science and Technology",
      period: "2023 – 2027",
      grade: "CGPA: 9.6/10",
      details: "Focusing on Core Computer Science, Distributed Systems, Cryptography, and Machine Learning."
    }
  ] as EducationItem[],
  resumes: [
    {
      title: "Software Engineering Resume",
      description: "Focused on backend engineering, software development, distributed systems, and full-stack projects.",
      fileName: "Narmadha_Devi_Software_Engineering_Resume.pdf",
      icon: "Code"
    },
    {
      title: "Cybersecurity Resume",
      description: "Focused on security engineering, security-focused system design, incident triage, and secure application development.",
      fileName: "Narmadha_Devi_Cybersecurity_Resume.pdf",
      icon: "Shield"
    },
    {
      title: "Machine Learning Resume",
      description: "Focused on AI/ML projects, optimization systems, computer vision, and applied machine learning.",
      fileName: "Narmadha_Devi_Machine_Learning_Resume.pdf",
      icon: "Brain"
    },
    {
      title: "General Resume",
      description: "Complete academic, technical, project, and extracurricular profile.",
      fileName: "Narmadha_Devi_General_Resume.pdf",
      icon: "FileText"
    }
  ] as ResumeVariant[],
  contact: {
    email: "narmadhadevi113@gmail.com",
    github: "https://github.com/Narmadha05",
    linkedin: "https://www.linkedin.com/in/narmadha-devi-m-a63702288/"
  } as ContactInfo
};
