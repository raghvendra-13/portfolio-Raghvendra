/**
 * Profile & Personal Information Data Configuration
 * RAGHVENDRA.OS
 * 
 * Instructions: You can easily update your personal information, links,
 * and status here without touching any HTML or CSS files.
 */

export const profileData = {
  name: "Raghvendra Pratap Singh",
  firstName: "Raghvendra",
  shortName: "RAGHVENDRA",
  handle: "raghvendra@dev",
  title: "Student | Frontend Developer | Problem Solver",
  careerGoal: "Aspiring Software Engineer",

  // Hero Copy
  headlineLead: "Turning Ideas Into",
  headlineAccent: "Clean, Practical Software.",
  supportingText:
    "BCA student focused on frontend engineering and Python—building fast web interfaces, solving practical problems, and sharpening CS fundamentals.",

  // Foundation bio
  bio: "I'm Raghvendra Pratap Singh, a BCA student and aspiring software engineer who enjoys building practical web experiences, exploring Python, solving problems, and continuously improving my engineering fundamentals.",

  // Extended about description
  aboutText:
    "Passionate BCA student and aspiring software developer with a strong foundation in core computer science concepts, object-oriented programming, and modern frontend development. Driven by a deep interest in Python, algorithmic problem-solving, and building practical solutions that make technology useful and accessible.",

  // Developer Status Panel
  currentStatus: [
    { label: "Primary Focus", value: "Python & Frontend", icon: "terminal" },
    { label: "Degree", value: "BCA Student", icon: "book" },
    { label: "Practicing", value: "Problem Solving", icon: "zap" },
    { label: "Career Goal", value: "Software Engineer", icon: "target" }
  ],

  // System HUD telemetry
  systemInfo: {
    osName: "RAGHVENDRA.OS",
    version: "v2.6.4",
    status: "AVAILABLE FOR COLLABORATION",
    role: "STUDENT | FRONTEND DEVELOPER",
    environment: "BCA / CS FOUNDATION",
    uptimeStart: new Date("2024-08-01T00:00:00")
  },

  // Social & Professional Links
  links: {
    github: "https://github.com/raghvendra-13",

    // Add your LinkedIn URL here when ready (hidden automatically while empty)
    linkedin: null,

    email: "kundanrajput67890@gmail.com",

    // Add path to your resume PDF file when ready
    resumeUrl: "#resume-placeholder"
  },

  // Core Pillars / Philosophy
  philosophy: [
    {
      title: "Practical Engineering",
      desc: "Building functional, real-world web applications and problem-solving tools rather than stopping at theory.",
      icon: "code"
    },
    {
      title: "Python & Algorithmic Curiosity",
      desc: "Exploring how systems, security heuristics, data structures, and algorithms work under the hood.",
      icon: "compass"
    },
    {
      title: "Continuous Refinement",
      desc: "Iterating through code, debugging edge cases, and adopting cleaner software patterns every day.",
      icon: "refresh"
    },
    {
      title: "Clean Problem Solving",
      desc: "Breaking down complex challenges into modular, readable, and maintainable components.",
      icon: "check"
    }
  ],

  // Experience & Academic Timeline (Genuine milestones only)
  timeline: [
    {
      id: "bca-journey",
      type: "EDUCATION",
      period: "Ongoing • Undergraduate",
      title: "Bachelor of Computer Applications (BCA)",
      organization: "Computer Science & Software Engineering Track",
      description:
        "Building a strong academic foundation in core computer science, object-oriented programming with Java and Python, relational databases, and modern web development.",
      highlights: ["Python & Java", "Databases & SQL", "Frontend Web", "Problem Solving"],
      featured: false
    },
    {
      id: "sih-healthcare",
      type: "HACKATHON INITIATIVE",
      period: "Hackathon & College Build",
      title: "Smart India Hackathon (SIH) — Healthcare Application",
      organization: "Student-Led Healthcare Platform",
      description:
        "Conceptualized and engineered the frontend architecture and interactive user flows for a smart healthcare web application aimed at improving patient service accessibility and appointment workflows.",
      highlights: ["Frontend Architecture", "Accessible UI", "Web APIs", "Team Collaboration"],
      featured: true
    },
    {
      id: "spam-security",
      type: "RESEARCH & BUILD",
      period: "Security Exploration",
      title: "Spam, Call & Threat Detection System",
      organization: "Python & Algorithm Research Project",
      description:
        "Designed heuristic and pattern-matching pipelines in Python to explore detection of spam emails, suspicious calls, and potentially harmful or virus-related digital content.",
      highlights: ["Python", "Heuristic Filtering", "Pattern Matching", "Security Concepts"],
      featured: false
    }
  ],

  // Footer closing statement
  footerQuote: "Built with plain HTML, CSS, JavaScript, and curiosity."
};
