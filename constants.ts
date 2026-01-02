
import { Skill, Project, Experience, Certification } from './types';

export const SKILLS: Skill[] = [
  { category: "Test Automation", items: ["Playwright", "Appium", "Selenium IDE", "Automation Architecture"] },
  { category: "Manual Engineering", items: ["Test Case Design", "Regression", "Smoke", "Sanity", "User Acceptance (UAT)"] },
  { category: "API & Integration", items: ["Postman", "REST APIs", "Newman", "Endpoint Validation"] },
  { category: "Speed & Load", items: ["Apache JMeter", "Performance Benchmarking", "Stress Testing"] },
  { category: "Tech Ecosystem", items: ["JIRA", "Azure DevOps", "Git", "Chrome DevTools", "VS Code"] },
  { category: "Quality Strategy", items: ["Agile/Scrum", "Kanban", "SDLC", "STLC", "Test Planning"] }
];

export const PROJECTS: Project[] = [
  {
    name: "Naxi Dropshipping Website (UAE)",
    domain: "E-Commerce",
    tools: ["Playwright", "Postman", "JMeter"],
    responsibilities: [
      "Tested product browsing, cart, checkout, payment gateway, and order tracking modules.",
      "Performed functional, regression, API, and performance testing.",
      "Validated cross-browser compatibility and reported defects with detailed reproduction steps."
    ]
  },
  {
    name: "Tailor Desk Application",
    domain: "Business Management App",
    tools: ["Manual Testing", "Postman"],
    responsibilities: [
      "Validated customer management, measurement records, order tracking, pricing, and delivery modules.",
      "Ensured data accuracy and usability for real-world tailoring workflows."
    ]
  },
  {
    name: "Skin Disease Detection App",
    domain: "AI/ML Healthcare",
    tools: ["Manual Testing", "API Testing"],
    responsibilities: [
      "Tested image upload, AI prediction accuracy, report generation, and doctor recommendation features.",
      "Ensured system stability and data privacy compliance."
    ]
  },
  {
    name: "Zoo Management Application",
    domain: "Tourism / Ticketing",
    tools: ["Manual Testing", "Android Studio"],
    responsibilities: [
      "Tested ticket booking, animal information, live map navigation, and user accessibility features across Android and web platforms."
    ]
  },
  {
    name: "Point of Sale (POS)",
    domain: "Performance & Load Testing",
    tools: ["Postman", "JIRA", "Apache JMeter"],
    responsibilities: [
      "Tested concurrent transactions, peak hour load, and API response time.",
      "Performed DB stress modules and conducted API testing for authentication."
    ]
  },
  {
    name: "Adawaat (Mobile App)",
    domain: "Services App (KSA)",
    tools: ["Playwright", "JMeter", "Postman"],
    responsibilities: [
      "Tested service booking, payment processing, and provider assignment.",
      "Implemented real-time status tracking using Postman and JMeter."
    ]
  }
];

export const EXPERIENCE: Experience[] = [
  {
    role: "Software Quality Assurance Engineer (QA Lead)",
    company: "Phi Horizon Company",
    period: "Feb 2020 – Present",
    highlights: [
      "Analyze business and functional requirements to create detailed test plans and test cases.",
      "Perform manual testing for web and mobile applications ensuring functional accuracy.",
      "Execute automation scripts using Selenium and Playwright for regression testing.",
      "Conduct API testing using Postman to validate request/response structures.",
      "Perform load and performance testing using Apache JMeter.",
      "Collaborate with developers and Scrum Masters in Agile sprints."
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  { name: "Agile Scrum Master", issuer: "Simplilearn SkillUp" },
  { name: "Agile Project Management", issuer: "KICKOFF Agile Badge" },
  { name: "Project Management Course", issuer: "Great Learning" },
  { name: "QA Techniques", issuer: "Alison" }
];
