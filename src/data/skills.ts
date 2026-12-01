import type { SkillCategory } from "@/types/skill";

// Source: https://github.com/v-i-s-h-a-n-t/v-i-s-h-a-n-t#-tech-stack
export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    icon: "code",
    technologies: [
      "Java",
      "JavaScript",
      "TypeScript",
      "Python",
      "C++",
      "SQL",
      "HTML5",
      "CSS3",
      "VB.NET",
      "Markdown",
    ],
  },
  {
    id: "frameworks-libraries",
    title: "Frameworks & Libraries",
    icon: "layout",
    technologies: [
      "Spring Boot",
      "Spring Data JPA",
      "Next.js",
      "React",
      "Node.js",
      "Express.js",
      "ASP.NET",
      "Tailwind CSS",
      "Java Swing",
    ],
  },
  {
    id: "databases-orm",
    title: "Databases & ORM",
    icon: "database",
    technologies: ["PostgreSQL", "MySQL", "Prisma", "JPA", "Hibernate", "JDBC"],
  },
  {
    id: "authentication-apis",
    title: "Authentication & APIs",
    icon: "terminal",
    technologies: ["Microsoft Entra ID", "REST API", "Java RMI", "JSON", "XML"],
  },
  {
    id: "testing-build",
    title: "Testing & Build",
    icon: "terminal",
    technologies: ["JUnit", "Apache Maven", "npm", "pnpm"],
  },
  {
    id: "development-tools",
    title: "Development Tools & IDEs",
    icon: "terminal",
    technologies: [
      "Git",
      "GitHub",
      "VS Code",
      "Apache NetBeans",
      "IntelliJ IDEA",
    ],
  },
  {
    id: "devops-platforms",
    title: "DevOps & Platforms",
    icon: "terminal",
    technologies: [
      "Docker",
      "Linux",
      "Windows Server",
      "Samba",
      "Windows",
      "macOS",
    ],
  },
  {
    id: "data-science",
    title: "Data Science & Data Mining",
    icon: "database",
    technologies: ["Pandas", "NumPy", "Scikit-learn", "Jupyter", "Matplotlib"],
  },
];
