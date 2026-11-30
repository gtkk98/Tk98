import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { projects } from "../data/projects";

const categories = ["All", "React", "Python", "AI", "TailwindCSS"];

export default function Projects() {
  const [activeTag, setActiveTag] = useState("All");

  const filteredProjects = activeTag === "All" 
    ? projects 
    : projects.filter(p => p.tags.includes(activeTag));

  return (
    <section id="projects" className="py-20 px-4">
      <h2 className="text-3xl font-medium text-center mb-10">Featured Projects</h2>
      
      {/* Filter Buttons */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        {categories.map(tag => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`px-4 py-2 rounded-full transition-all ${
              activeTag === tag ? "bg-blue-600 text-white" : "bg-white/10 border border-white/10 text-[#B8B8B8]"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <AnimatePresence>
          {filteredProjects.map(project => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white/5 p-6 rounded-2xl border border-white/10"
            >
              <h3 className="text-xl font-medium mb-2 text-white">{project.title}</h3>
              <p className="text-[#B8B8B8] mb-4">{project.description}</p>
              <div className="flex gap-2">
                {project.tags.map(t => <span key={t} className="text-xs text-blue-400 font-medium">#{t}</span>)}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}