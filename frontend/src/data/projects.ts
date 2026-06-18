export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[]; // ['React', 'Python', etc.]
  image: string;
  github: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "LexiFlow AI Article Writer",
    description: "A tool that takes a single prompt and generates structured 2,000-word articles.",
    tags: ["Python", "FastAPI", "AI", "React", "TailwindCSS",],
    image: "/project1.jpg",
    github: "https://github.com/gtkk98/Long-Form-AI-Article-SEO-Writer"
  },
  {
    id: 2,
    title: "Di AI Diamond Market",
    description: "A real-time, AI-powered web platform for the diamond market that connects buyers/sellers, tracks pricing and demand, and provides predictive AI insights.",
    tags: ["React", "TailwindCSS", "Python", "FastAPI", "AI"],
    image: "/project2.jpg",
    github: "https://github.com/gtkk98/Di-AI_Diamond_Market"
  }
];