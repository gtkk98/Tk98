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
        <h2 className="text-3xl font-medium text-center mb-16 text-white">
          Experience & Education
        </h2>

        {/* Timeline Container */}
        <div className="relative border-l border-white/10 ml-3 md:ml-6 space-y-12">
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
              <div className="absolute -left-4 md:-left-[18px] top-1 w-8 h-8 md:w-9 md:h-9 rounded-full bg-white border-2 border-white/10 flex items-center justify-center shadow-sm">
                {getIcon(item.type)}
              </div>

              {/* Content Card */}
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                  <h3 className="text-xl font-medium text-white">
                    {item.title}
                  </h3>
                  <span className="inline-block px-3 py-1 bg-white/10 text-[#FF8A00] text-sm font-medium rounded-full w-max">
                    {item.date}
                  </span>
                </div>
                <h4 className="text-lg font-medium text-[#B8B8B8] mb-4">
                  {item.organization}
                </h4>
                <p className="text-[#B8B8B8] leading-relaxed">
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