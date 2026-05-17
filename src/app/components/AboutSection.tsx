import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Database, Brain, BarChart3, Code } from "lucide-react";

const features = [
  {
    icon: Database,
    title: "Data Engineering",
    description: "End-to-end data pipelines and ETL processes",
  },
  {
    icon: Brain,
    title: "Machine Learning",
    description: "Predictive models and forecasting systems",
  },
  {
    icon: BarChart3,
    title: "Data Visualization",
    description: "Interactive dashboards for insights",
  },
  {
    icon: Code,
    title: "Full Stack Development",
    description: "Building complete web applications",
  },
];

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-32 bg-black overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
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
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* About Text */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl">
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-xl" />
              <p className="text-gray-300 leading-relaxed text-lg relative z-10">
                I'm Rahul Nagpure, a Master's student in Data Analytics at the
                University of Galway. I build end-to-end data products — from
                cleaning and modeling real-world data to delivering interactive
                dashboards for decision-making. My interests include time-series
                forecasting, inventory optimization, and natural language processing.
                I enjoy creating systems that are accurate, explainable, and useful in
                real business scenarios.
              </p>
            </div>

            {/* Stats or Highlights */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                className="p-4 bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20 rounded-xl"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-3xl font-bold text-blue-400 mb-1">5+</div>
                <div className="text-gray-400 text-sm">Years Experience</div>
              </motion.div>
              <motion.div
                className="p-4 bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20 rounded-xl"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-3xl font-bold text-purple-400 mb-1">10+</div>
                <div className="text-gray-400 text-sm">Projects Completed</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="group p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/10 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="mb-4 w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <feature.icon className="text-blue-400" size={24} />
                </div>
                <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
