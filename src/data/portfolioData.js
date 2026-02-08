/**
 * Portfolio content – edit this single file to update your entire portfolio.
 * All sections (Hero, About, Skills, Projects, Contact, Navbar) read from here.
 */

// Profile image from src/assets (use string path like '/avatar.png' for public folder instead)
import profileImage from '../assets/avatar.png';

export const portfolioData = {
  // ----- Navbar -----
  siteName: 'Abhilash',

  // ----- Hero -----
  hero: {
    avatar: profileImage, // Profile photo from src/assets/avatar.png
    name: 'Abhilash Srimanthula',
    role: 'Java Full Stack Developer',
    intro:
      "2 years building scalable web applications with Java, Spring Boot, Microservices, and React. Focused on backend development, RESTful APIs, and delivering production-ready applications.",
  },

  // ----- About -----
  about: {
    summary:
      "Java Full Stack Developer with 1 year and 10 months of hands-on experience in designing and developing scalable web applications using Java, Spring Boot, Microservices, React.js, and RESTful APIs. Strong experience in backend development, frontend integration, database management, and basic cloud deployment, with a focus on improving application performance and system reliability. Passionate about continuous learning, problem-solving, and delivering high-quality, production-ready applications in fast-paced environments.",
    focus:
      "Certified Java Developer (FLM) and Smart Coder (Smart Interviews, 2023). Experience at AJA Consulting Services and IBM (Contract). My stack centers on Java, Spring Boot, Microservices, and React—with REST APIs, Spring Security (JWT), and Agile delivery.",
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
      name: 'BGW (Billing Gateway)',
      description:
        "Backend middleware application in AT&T's billing ecosystem. Acts as a central gateway between upstream systems (CDAM) and downstream systems (UBAM), handling billing-related transactions and charge information during monthly billing cycles. Enhanced RESTful APIs, request validation, logging, and exception handling.",
      tech: ['Java', 'Spring Boot', 'RESTful APIs', 'Billing Ecosystem', 'Middleware'],
      github: null, // e.g. 'https://github.com/yourusername/repo'
      live: null,   // e.g. 'https://your-demo.com'
    },
    {
      id: '2',
      name: 'M-FIT (My First IT Job)',
      description:
        'Web-based application built on microservices architecture to manage the Online Orientation Booking and Tracking System. Helps organisations manage orientation slots for new users and employees. Users can book orientation slots, receive notifications, and track their progress through onboarding.',
      tech: ['Java', 'Spring Boot', 'Microservices', 'Feign Client', 'Spring Data JPA', 'REST APIs', 'Agile', 'Jira'],
      github: null,
      live: null,
    },
  ],

  // ----- Contact -----
  contact: {
    email: 'abhilashsrimanthula@gmail.com',
    linkedIn: 'https://www.linkedin.com/in/abhilash91/',
    subtitle: 'Have a project in mind or want to connect? Send me a message.',
  },

  // ----- Page title (browser tab) -----
  pageTitle: 'Abhilash Srimanthula | Java Full Stack Developer',
};
