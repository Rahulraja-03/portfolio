/**
 * Central personal profile & page copy.
 * Edit this file to update headings, contact info, stats, or navigation links
 * without modifying any layout or component code.
 */

export const PROFILE = {
  fullName: "Rahulraja G",
  resumeDisplayName: "RAHULRAJA.G",
  shortName: "Rahulraja",
  brandInitial: "R",
  title: "Full Stack Developer",
  greeting: "Hello, I'm",
  summary:
    "Full Stack Developer with 3 years of experience specializing in building web and mobile applications using Angular, React, Next.js, and React Native. Skilled in backend development with .NET and proficient in database management. Adept at delivering high-quality, scalable, and efficient solutions across the full software development lifecycle.",
  aboutHeading: "I am a Full Stack Developer",
  aboutParagraphs: [
    "I build reliable, user-friendly web and mobile applications end to end — from responsive interfaces in React, Next.js, Angular, and React Native to secure REST APIs powered by ASP.NET and C#.",
    "Across healthcare, e-commerce, event management, and analytics platforms, I focus on clean architecture, efficient database design, and smooth integrations that solve real operational needs.",
  ],
  email: "rahulraja.gofficial@gmail.com",
  phone: "+91 9597792083",
  phoneHref: "tel:+919597792083",
  resumeUrl: "/Rahulraja_resume.pdf",
  resumeFileName: "Rahulraja_resume.pdf",
  photoAlt:
    "Portrait of Rahulraja G, Full Stack Developer, wearing a navy suit and tie",
  availabilityNote: "Open to full-time roles and collaborative engineering projects.",
  copyrightYear: "2026",
};

export const HERO_STATS = [
  { value: "3+", label: "Years Experience" },
  { value: "8", label: "Projects Delivered" },
  { value: "2", label: "Companies" },
];

export const NAV_LINKS = [
  { label: "Home", href: "home" },
  { label: "About", href: "about" },
  { label: "Process", href: "process" },
  { label: "Experience", href: "experience" },
  { label: "Projects", href: "projects" },
  { label: "Skills", href: "skills" },
  { label: "Education", href: "education" },
];

export const PROCESS_SECTION = {
  heading: "How I Build",
  paragraphs: [
    "Every product I work on follows a clear engineering flow — aligning architecture, API contracts, data models, and interface polish across the full software development lifecycle.",
    "Working in small, collaborative teams of 2 to 5 engineers has taught me to take ownership from initial requirements through database design, deployment, and iteration.",
  ],
  steps: [
    {
      step: "1",
      title: "Frontend & Mobile",
      description:
        "Responsive, accessible interfaces built with React, Next.js, Angular, Tailwind CSS, Bootstrap, and React Native.",
      icon: "layout",
    },
    {
      step: "2",
      title: "Backend & APIs",
      description:
        "Secure, scalable RESTful APIs and business logic engineered with ASP.NET, .NET Core, and C#.",
      icon: "server",
    },
    {
      step: "3",
      title: "Database Design",
      description:
        "Structured and dynamic data models managed efficiently with SQL Server, MySQL, MongoDB, and Entity Framework.",
      icon: "database",
    },
    {
      step: "4",
      title: "Cloud & Integrations",
      description:
        "Real-time video and third-party workflows using Agora SDK, Azure Blob Storage, AWS, and Google APIs.",
      icon: "cloud",
    },
  ],
};

export const CTA_BANNER = {
  heading: "Do you have a project idea? Let's discuss your project!",
  description:
    "Looking for a full stack developer to help design, build, or scale your next web or mobile application? Let's talk about how we can work together.",
  buttonLabel: "Let's work together",
  buttonHref: "#contact",
};
