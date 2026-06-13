/**
 * Portfolio content – edit this single file to update your entire portfolio.
 * All sections (Hero, About, Skills, Projects, Contact, Navbar) read from here.
 */

// Profile image from public folder
const profileImage = '/avatar.png';

export const portfolioData = {
  // ----- Navbar -----
  siteName: 'AbhilashChary Srimanthula',

  // ----- Hero -----
  hero: {
    avatar: profileImage, // Profile photo from public/avatar.png
    name: 'AbhilashChary Srimanthula',
    role: 'Java Full Stack Developer',
    intro:
      "2+ years building scalable web applications with Java, Spring Boot, Microservices, and React. Focused on backend development, RESTful APIs, and delivering production-ready applications.",
    phone: '+91 9515562391',
  },

  // ----- About -----
  about: {
    summary:
      "Java Full Stack Developer with 2+ years of hands-on experience in designing and developing scalable web applications using Java, Spring Boot, Microservices, React.js, and RESTful APIs. Strong experience in backend development, frontend integration, database management, and basic cloud deployment, with a focus on improving application performance and system reliability. Passionate about continuous learning, problem-solving, and delivering high-quality, production-ready applications in fast-paced environments.",
    focus:
      "Certified Java Developer (FLM) and Smart Coder (Smart Interviews, 2023). Experience at AJA Consulting Services and IBM. My stack centers on Java, Spring Boot, Microservices, and React—with REST APIs, Spring Security (JWT), and Agile delivery.",
  },

  // ----- Skills (categories and items) -----
  skills: [
    { title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Redux'] },
    {
      title: 'Backend',
      items: [
        'Java',
        'Spring Boot',
        'Spring MVC',
        'Spring Data JPA',
        'Hibernate',
        'RESTful APIs',
        'Microservices',
        'Spring Security (JWT)',
      ],
    },
    { title: 'Databases', items: ['MySQL', 'PostgreSQL', 'SQL'] },
    {
      title: 'Testing & Optimisation',
      items: ['JUnit', 'Jest', 'Mockito', 'API Testing', 'Unit Testing'],
    },
    {
      title: 'DevOps & Tools',
      items: ['Git', 'CI/CD', 'Agile (Scrum)', 'Docker', 'Postman', 'Jira', 'Jenkins'],
    },
    { title: 'Cloud & Deployment', items: ['AWS', 'Maven', 'Firebase', 'Netlify'] },
  ],

  // ----- Projects -----
  projects: [
    {
      id: '1',
      name: 'BGW (AT&T)',
      description:
        "Backend middleware application in AT&T's billing ecosystem. Acts as a central gateway between upstream systems (CDAM) and downstream systems (UBAM), handling billing-related transactions and charge information during monthly billing cycles. Enhanced RESTful APIs, request validation, logging, and exception handling.",
      tech: ['Java', 'Spring Boot', 'RESTful APIs', 'Billing Ecosystem', 'Middleware'],
      company: 'IBM',
      period: 'Nov 2025 – Present',
      github: null,
      live: null,
    },
    {
      id: '2',
      name: 'M-FIT (My First IT Job)',
      description:
        'Web-based application built on microservices architecture to manage the Online Orientation Booking and Tracking System. Helps organisations manage orientation slots for new users and employees. Users can book orientation slots, receive notifications, and track their progress through onboarding.',
      tech: ['Java', 'Spring Boot', 'Microservices', 'Feign Client', 'Spring Data JPA', 'REST APIs', 'Agile', 'Jira'],
      company: 'AJA Consulting Services',
      period: 'April 2024 – Nov 2025',
      github: null,
      live: null,
    },
    {
      id: '3',
      name: 'BMP (Book My Purohith)',
      description:
        'Web-based application built using microservices architecture. The platform enables users to book appointments for various pooja ceremonies, hire qualified purohits (priests) for conducting rituals, and order the required pooja samagri (ritual materials). The application provides a seamless end-to-end experience for organizing and managing religious ceremonies.',
      tech: ['Java', 'Spring Boot', 'Microservices', 'Spring Data JPA', 'REST APIs'],
      company: 'AJA Consulting Services',
      period: 'April 2024 – Nov 2025',
      github: null,
      live: null,
    },
  ],

  // ----- Experience -----
  experience: [
    {
      id: '1',
      title: 'Full-Stack Java Developer',
      company: 'IBM',
      location: 'Bangalore',
      period: 'Nov 2025 – Present',
      description:
        'Worked on BGW (AT&T), a backend middleware application in AT&T\'s billing ecosystem. Involved in understanding existing billing workflows and application architecture. Enhanced and modified existing RESTful APIs to support billing-related requirement changes. Worked on request validation, logging, and exception handling.',
    },
    {
      id: '2',
      title: 'Full-Stack Java Developer',
      company: 'AJA Consulting Services',
      location: 'Hyderabad',
      period: 'April 2024 – Nov 2025',
      description:
        'Developed M-FIT (My First IT Job) - a web-based application built on microservices architecture for managing Online Orientation Booking and Tracking System. Also worked on BMP (Book My Purohith) - a platform for booking pooja ceremonies and hiring priests.',
    },
  ],

  // ----- Education -----
  education: [
    {
      id: '1',
      degree: 'Bachelor of Technology (B Tech) in Electronics and Communication Engineering',
      institution: 'ACE Engineering College',
      location: 'Hyderabad',
      period: 'Aug 2020 – June 2024',
      gpa: '7.01/10',
    },
    {
      id: '2',
      degree: 'Intermediate',
      institution: 'Shine Junior College',
      location: 'Warangal',
      period: 'Completed in 2020',
      gpa: '90%',
    },
  ],

  // ----- Certifications -----
  certifications: [
    {
      id: '1',
      name: 'Certified Java Developer – FLM',
      issuer: 'Frontlines Media',
    },
    {
      id: '2',
      name: 'Certified Smart Coder',
      issuer: 'Smart Interviews',
      year: '2023',
    },
  ],

  // ----- Contact -----
  contact: {
    email: 'abhilashsrimanthula@gmail.com',
    phone: '+91 9515562391',
    linkedIn: 'https://www.linkedin.com/in/abhilash91/',
    subtitle: 'Have a project in mind or want to connect? Send me a message.',
  },

  // ----- Page title (browser tab) -----
  pageTitle: 'AbhilashChary Srimanthula | Java Full Stack Developer',
};
