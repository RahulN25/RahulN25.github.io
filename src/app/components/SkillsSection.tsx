import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

const skills = {
  "Data / ML": [
    { name: "Python", color: "from-blue-500 to-cyan-500" },
    { name: "SQL", color: "from-cyan-500 to-teal-500" },
    { name: "Machine Learning", color: "from-teal-500 to-green-500" },
    { name: "Natural Language Processing", color: "from-green-500 to-emerald-500" },
    { name: "Data Visualization", color: "from-emerald-500 to-blue-500" },
  ],
  "Dev / Web": [
    { name: "HTML", color: "from-orange-500 to-red-500" },
    { name: "CSS", color: "from-blue-500 to-indigo-500" },
    { name: "JavaScript", color: "from-yellow-500 to-orange-500" },
    { name: "Web Development", color: "from-purple-500 to-pink-500" },
  ],
  Other: [
    { name: "Java", color: "from-red-500 to-orange-500" },
    { name: "C++", color: "from-blue-500 to-purple-500" },
    { name: "MySQL", color: "from-cyan-500 to-blue-500" },
    { name: "Figma", color: "from-pink-500 to-purple-500" },
    { name: "Blender", color: "from-orange-500 to-amber-500" },
    { name: "MS Office", color: "from-blue-500 to-sky-500" },
    { name: "PHP", color: "from-indigo-500 to-purple-500" },
  ],
};

export function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative py-32 bg-black overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 right-1/3 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/3 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto" />
        </motion.div>

        {/* Skills Categories */}
        <div className="space-y-12">
          {Object.entries(skills).map(([category, skillList], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
            >
              {/* Category Title */}
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500" />
                {category}
              </h3>

              {/* Skills Grid */}
              <div className="flex flex-wrap gap-4">
                {skillList.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    className="group relative"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 0.4,
                      delay: categoryIndex * 0.2 + index * 0.05,
                    }}
                    whileHover={{ scale: 1.1, y: -5 }}
                  >
                    {/* Skill Pill */}
                    <div className="relative px-6 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full overflow-hidden cursor-pointer">
                      {/* Hover Gradient Effect */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${skill.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
                      />

                      {/* Skill Name */}
                      <span className="relative z-10 text-white font-medium text-sm">
                        {skill.name}
                      </span>

                      {/* Glow on Hover */}
                      <div
                        className={`absolute inset-0 blur-xl bg-gradient-to-r ${skill.color} opacity-0 group-hover:opacity-50 transition-opacity duration-300 -z-10`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative Elements */}
        <motion.div
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
              15+
            </div>
            <div className="text-gray-400">Technologies</div>
          </div>
          <div className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              3+
            </div>
            <div className="text-gray-400">Specializations</div>
          </div>
          <div className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-blue-400 bg-clip-text text-transparent mb-2">
              100%
            </div>
            <div className="text-gray-400">Passion</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
