import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { GraduationCap } from "lucide-react";

const education = [
  {
    year: "2025 - 2026",
    degree: "MSc in Data Analytics",
    institution: "University of Galway, Ireland",
    description: "Specializing in advanced data analytics and machine learning",
  },
  {
    year: "2021 - 2024",
    degree: "B.Tech in Computer Engineering",
    institution: "CGPA: 8.35",
    description: "Focused on software development and data structures",
  },
  {
    year: "2019 - 2021",
    degree: "Diploma in Computer Engineering",
    institution: "96.69%",
    description: "Foundation in computer science and programming",
  },
  {
    year: "2017 - 2019",
    degree: "Class XII",
    institution: "73.69%",
    description: "Higher secondary education with focus on science",
  },
  {
    year: "2016 - 2017",
    degree: "Class X",
    institution: "90.40%",
    description: "Secondary education",
  },
];

export function EducationSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="relative py-32 bg-black overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Education Journey
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Central Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-blue-500" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {education.map((item, index) => (
              <motion.div
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                {/* Content Card */}
                <div
                  className={`w-full md:w-5/12 ${
                    index % 2 === 0 ? "md:text-right md:pr-12" : "md:pl-12"
                  }`}
                >
                  <motion.div
                    className="group relative p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300"
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 rounded-2xl transition-all duration-300" />

                    <div className="relative z-10">
                      <div className="text-blue-400 font-semibold mb-2">
                        {item.year}
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">
                        {item.degree}
                      </h3>
                      <div className="text-gray-300 font-medium mb-3">
                        {item.institution}
                      </div>
                      <p className="text-gray-400 text-sm">{item.description}</p>
                    </div>
                  </motion.div>
                </div>

                {/* Center Dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full items-center justify-center shadow-lg shadow-blue-500/50">
                  <GraduationCap className="text-white" size={24} />
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
