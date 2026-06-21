import { motion } from "motion/react";
import { FaBriefcase, FaGraduationCap, FaCertificate } from "react-icons/fa";
import { experienceData } from "../data/journey";

export default function Journey() {
  // Helper function to pick the right icon based on the type of entry
  const getIcon = (type: string) => {
    switch (type) {
      case "experience": return <FaBriefcase className="text-blue-500" />;
      case "education": return <FaGraduationCap className="text-emerald-500" />;
      case "certification": return <FaCertificate className="text-purple-500" />;
      default: return <FaBriefcase className="text-blue-500" />;
    }
  };

  return (
    <section id="journey" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-16 text-slate-900 dark:text-white">
          Experience & Education
        </h2>

        {/* Timeline Container */}
        <div className="relative border-l border-slate-200 dark:border-slate-700 ml-3 md:ml-6 space-y-12">
          {experienceData.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Node (The Icon Circle) */}
              <div className="absolute -left-4 md:-left-[18px] top-1 w-8 h-8 md:w-9 md:h-9 rounded-full bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 flex items-center justify-center shadow-sm">
                {getIcon(item.type)}
              </div>

              {/* Content Card */}
              <div className="bg-white dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                    {item.title}
                  </h3>
                  <span className="inline-block px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold rounded-full w-max">
                    {item.date}
                  </span>
                </div>
                <h4 className="text-lg font-medium text-slate-600 dark:text-slate-400 mb-4">
                  {item.organization}
                </h4>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}