import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { ExternalLink, Github, Star, Calendar } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Sales Forecasting and Inventory Management",
    description:
      "Built an end-to-end forecasting system to predict sales demand and convert forecasts into inventory decisions. Compared time-series + ML models with time-based validation. Built an interactive dashboard showing forecasts, uncertainty bands, and recommended reorder quantities using service levels and lead time assumptions.",
    tags: ["Python", "Time Series", "ML", "Streamlit", "Plotly", "Inventory Optimization"],
    featured: true,
    github: "https://github.com/rahuln25",
    demo: "#",
    year: "2024",
  },
  {
    id: 2,
    title: "Interactive Dashboard for Data Visualization and Prediction",
    description:
      "Interactive dashboard combining advanced data visualization with predictive analytics using ML models.",
    tags: ["Python", "Streamlit", "Plotly", "Pandas"],
    featured: false,
    github: "https://github.com/rahuln25",
    demo: "#",
    year: "2023",
  },
  {
    id: 3,
    title: "Twitter Sentiment Analysis",
    description:
      "Sentiment analysis of tweets around an event; data processing and model evaluation.",
    tags: ["Python", "NLP", "Text Analytics"],
    featured: false,
    github: "https://github.com/rahuln25",
    demo: "#",
    year: "2023",
  },
  {
    id: 4,
    title: "Legal Talks",
    description:
      "Q&A platform for legal queries with structured content and user flow.",
    tags: ["Web", "Django", "Python", "JavaScript"],
    featured: false,
    github: "https://github.com/rahuln25",
    demo: "#",
    year: "2022",
  },
  {
    id: 5,
    title: "Medsplzz",
    description:
      "Informative health/medicine website with structured content pages.",
    tags: ["Web", "HTML", "CSS"],
    featured: false,
    github: "https://github.com/rahuln25",
    demo: "#",
    year: "2022",
  },
  {
    id: 6,
    title: "Smart Parking System (IoT)",
    description:
      "Smart car parking system concept using sensors and control logic.",
    tags: ["IoT", "Arduino", "Sensors"],
    featured: false,
    github: "https://github.com/rahuln25",
    demo: "#",
    year: "2021",
  },
];

export function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="relative py-32 bg-black overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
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
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-4" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            A collection of projects showcasing my expertise in data analytics, machine
            learning, and full-stack development
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className={`group relative ${project.featured ? "lg:col-span-2" : ""
                }`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <motion.div
                className={`relative p-8 bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden transition-all duration-500 h-full ${project.featured ? "md:p-10" : ""
                  }`}
                whileHover={{
                  y: -10,
                  boxShadow: "0 20px 60px rgba(96, 165, 250, 0.3)",
                }}
              >
                {/* Featured Badge */}
                {project.featured && (
                  <motion.div
                    className="absolute top-6 right-6 flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-full backdrop-blur-sm"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring" }}
                  >
                    <Star className="text-yellow-400" size={16} fill="currentColor" />
                    <span className="text-yellow-400 text-sm font-semibold">
                      Featured
                    </span>
                  </motion.div>
                )}

                {/* Year Badge */}
                <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1.5 bg-blue-500/20 border border-blue-500/30 rounded-full backdrop-blur-sm">
                  <Calendar size={14} className="text-blue-400" />
                  <span className="text-blue-400 text-sm font-medium">
                    {project.year}
                  </span>
                </div>

                {/* Animated gradient border */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-[-2px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur-sm animate-pulse" />
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 transition-all duration-500 rounded-3xl" />

                {/* Content */}
                <div className="relative z-10 pt-14">
                  <h3
                    className={`font-bold text-white mb-4 group-hover:text-blue-300 transition-colors ${project.featured ? "text-3xl" : "text-2xl"
                      }`}
                  >
                    {project.title}
                  </h3>

                  <p
                    className={`text-gray-400 mb-6 leading-relaxed ${project.featured ? "text-lg" : "text-base"
                      }`}
                  >
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map((tag, tagIndex) => (
                      <motion.span
                        key={tag}
                        className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm text-gray-300 hover:bg-white/20 hover:border-blue-400/50 hover:text-blue-300 transition-all cursor-default"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.2 + tagIndex * 0.05 }}
                        whileHover={{ scale: 1.1 }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <motion.a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn relative flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl overflow-hidden"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                      <ExternalLink size={18} className="relative z-10" />
                      <span className="relative z-10 font-medium">Live Demo</span>
                    </motion.a>

                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn relative flex items-center gap-2 px-6 py-3 border-2 border-white/20 text-white rounded-xl hover:border-blue-400/50 hover:bg-blue-500/10 transition-all overflow-hidden"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github size={18} className="group-hover/btn:rotate-12 transition-transform" />
                      <span className="font-medium">GitHub</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 to-purple-500/0 group-hover/btn:from-blue-500/20 group-hover/btn:to-purple-500/20 transition-all" />
                    </motion.a>
                  </div>
                </div>

                {/* Decorative corner elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-500/10 to-transparent rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}