export interface Skill {
  id: string;
  title: string;
  items: string[];
}

export const skills: Skill[] = [
  {
    id: "cloud-devops",
    title: "cloud",
    items: ["AWS", "Docker", "GitHub Actions", "Nginx", "Vercel"],
  },
  {
    id: "frontend",
    title: "frontend",
    items: ["Next.js", "React", "Tailwind CSS", "Redux Toolkit", "React Query"],
  },
  {
    id: "backend",
    title: "backend",
    items: ["Node.js", "Express", "FastAPI", "PostgreSQL", "Prisma", "Redis"],
  },
  {
    id: "languages-tools",
    title: "language & tools",
    items: ["TypeScript", "JavaScript", "Python", "SQL", "Git", "Linux"],
  },
];
