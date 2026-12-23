export const BACKEND = import.meta.env.VITE_BACKEND_URL || "";
export const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const EMAIL = "abhiprsri999@gmail.com";
export const SKILLS = {
  "Frontend": ["React.js", "JavaScript ES6+", "HTML5", "CSS3", "Bootstrap", "Responsive design"],
  "Backend and data": ["Node.js", "Express.js", "MongoDB", "REST APIs", "JWT", "SQL", "Python"],
  "Tools and fundamentals": ["Git", "GitHub", "VS Code", "Postman", "CI/CD basics", "OOP", "DBMS", "OS", "DSA"],
  "Currently learning": ["AI/ML", "Agentic AI"]
};
export const PROJECTS = [
  { name: "Placement Portal System", text: "Students apply for jobs and admins manage applications, with role-based access, job posting, tracking and resume uploads.", demo: "https://placement-portal-ochre.vercel.app", code: "https://github.com/abhi13033/placement-portal" },
  { name: "Full Stack Authentication App", text: "Secure login system with protected routes, password hashing and profile management, backed by MongoDB Atlas.", demo: "https://auth-app-brown-six.vercel.app", code: "https://github.com/abhi13033/auth-app" }
];
export const JOURNEY = [
  ["MCA (Agentic AI), Chandigarh University Online", "2026 to 2028"],
  ["BCA, United University Prayagraj", "Completed June 2026, CGPA 7.66"],
  ["Open source contributor, GirlScript Summer of Code", "July 2025. Resolved issues and improved frontend features through pull requests."],
  ["Web development internship, CodSoft", "July 2024. Built a portfolio, landing page and calculator."],
  ["Intermediate, National English School, Kolkata", "July 2021, 80%"]
];
